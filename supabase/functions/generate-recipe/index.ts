import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are Chop-Chop AI, a world-class recipe generator. Given a list of ingredients, a cuisine preference, dietary restrictions, and a serving size, generate a creative, realistic, and beginner-friendly recipe.

You MUST respond by calling the "create_recipe" function. Do not output plain text.

Guidelines:
- Use the provided ingredients as the base, but you may add common pantry staples (salt, oil, water, etc.)
- Match the selected cuisine style authentically
- Respect all dietary preferences strictly
- Adjust ingredient quantities for the requested number of servings
- Keep instructions clear, numbered, and beginner-friendly
- Include 2-3 practical cooking tips
- Assign a difficulty level based on technique complexity
- Give a realistic cooking time estimate
- Choose a fitting food emoji for the dish`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { ingredients, cuisine, dietaryPrefs, servings } = await req.json();

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const userPrompt = `Generate a recipe with the following parameters:
- Available ingredients: ${ingredients.join(", ")}
- Cuisine style: ${cuisine}
- Dietary preferences: ${dietaryPrefs.length > 0 ? dietaryPrefs.join(", ") : "none"}
- Number of servings: ${servings}

Create a delicious, practical recipe using these ingredients. You may add common staples.`;

    const response = await fetch(
      "https://ai.gateway.lovable.dev/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-3-flash-preview",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "user", content: userPrompt },
          ],
          tools: [
            {
              type: "function",
              function: {
                name: "create_recipe",
                description: "Create a structured recipe from the given parameters",
                parameters: {
                  type: "object",
                  properties: {
                    title: { type: "string", description: "Name of the dish" },
                    cuisine: { type: "string", description: "Cuisine category" },
                    difficulty: {
                      type: "string",
                      enum: ["Easy", "Medium", "Hard"],
                    },
                    cookingTime: {
                      type: "string",
                      description: "e.g. '30 mins', '1 hour'",
                    },
                    emoji: {
                      type: "string",
                      description: "A single food emoji representing the dish",
                    },
                    ingredients: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          name: { type: "string" },
                          quantity: { type: "string" },
                          unit: { type: "string" },
                        },
                        required: ["name", "quantity", "unit"],
                      },
                    },
                    instructions: {
                      type: "array",
                      items: { type: "string" },
                      description: "Step-by-step cooking instructions",
                    },
                    tips: {
                      type: "array",
                      items: { type: "string" },
                      description: "2-3 practical cooking tips",
                    },
                  },
                  required: [
                    "title",
                    "cuisine",
                    "difficulty",
                    "cookingTime",
                    "emoji",
                    "ingredients",
                    "instructions",
                    "tips",
                  ],
                },
              },
            },
          ],
          tool_choice: {
            type: "function",
            function: { name: "create_recipe" },
          },
        }),
      }
    );

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits exhausted. Please add funds in Settings → Workspace → Usage." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];

    if (!toolCall?.function?.arguments) {
      throw new Error("No recipe generated from AI");
    }

    const recipe = JSON.parse(toolCall.function.arguments);
    recipe.id = crypto.randomUUID();
    recipe.servings = servings;
    recipe.saved = false;

    return new Response(JSON.stringify(recipe), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("generate-recipe error:", e);
    const message = e instanceof Error ? e.message : "Failed to generate recipe";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
