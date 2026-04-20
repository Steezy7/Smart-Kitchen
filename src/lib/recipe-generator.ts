export interface Recipe {
  id: string;
  title: string;
  cuisine: string;
  difficulty: "Easy" | "Medium" | "Hard";
  cookingTime: string;
  servings: number;
  ingredients: { name: string; quantity: string; unit: string }[];
  instructions: string[];
  tips: string[];
  emoji: string;
  saved?: boolean;
}

export type Cuisine = "nigerian" | "continental" | "asian" | "fastfood";
export type DietaryPref =
  | "vegetarian"
  | "vegan"
  | "halal"
  | "low-carb"
  | "high-protein";

const nigerianRecipes: Omit<Recipe, "id" | "servings" | "saved">[] = [
  {
    title: "Jollof Rice",
    cuisine: "Nigerian",
    difficulty: "Medium",
    cookingTime: "45 mins",
    emoji: "🍚",
    ingredients: [
      { name: "Long grain rice", quantity: "3", unit: "cups" },
      { name: "Tomato paste", quantity: "4", unit: "tbsp" },
      { name: "Fresh tomatoes", quantity: "6", unit: "medium" },
      { name: "Scotch bonnet pepper", quantity: "3", unit: "pieces" },
      { name: "Onion", quantity: "2", unit: "large" },
      { name: "Vegetable oil", quantity: "4", unit: "tbsp" },
      { name: "Seasoning cubes", quantity: "2", unit: "cubes" },
      { name: "Thyme", quantity: "1", unit: "tsp" },
      { name: "Curry powder", quantity: "1", unit: "tsp" },
      { name: "Salt", quantity: "1", unit: "tsp" },
    ],
    instructions: [
      "Blend tomatoes, pepper, and one onion into a smooth paste.",
      "Dice the remaining onion. Heat oil in a heavy-bottomed pot over medium heat.",
      "Fry the diced onion until golden and translucent, about 3 minutes.",
      "Add tomato paste and fry for 5 minutes, stirring constantly until it darkens.",
      "Pour in the blended tomato mixture. Cook on medium-high heat for 20 minutes until oil floats on top — this is key for authentic Jollof.",
      "Add seasoning cubes, thyme, curry powder, and salt. Stir well.",
      "Wash rice thoroughly and add to the pot. Add water to just cover the rice by half an inch.",
      "Cover tightly with foil, then the pot lid. Cook on low heat for 30 minutes without opening.",
      "Check rice — if still firm, sprinkle water and cook 10 more minutes.",
      "Fluff with a fork. The bottom should have a slight smokiness (the coveted 'party jollof' bottom).",
    ],
    tips: [
      "For party-style Jollof, let the bottom crisp slightly — Nigerians call this the best part!",
      "Use parboiled rice for a non-sticky result.",
      "The longer you fry the tomato base, the richer the flavor.",
    ],
  },
  {
    title: "Egusi Soup",
    cuisine: "Nigerian",
    difficulty: "Medium",
    cookingTime: "40 mins",
    emoji: "🥘",
    ingredients: [
      { name: "Ground egusi (melon seeds)", quantity: "2", unit: "cups" },
      { name: "Palm oil", quantity: "1/2", unit: "cup" },
      { name: "Spinach or ugu leaves", quantity: "300", unit: "g" },
      { name: "Stockfish", quantity: "100", unit: "g" },
      { name: "Crayfish (ground)", quantity: "2", unit: "tbsp" },
      { name: "Scotch bonnet pepper", quantity: "2", unit: "pieces" },
      { name: "Onion", quantity: "1", unit: "medium" },
      { name: "Seasoning cubes", quantity: "2", unit: "cubes" },
      { name: "Salt", quantity: "1", unit: "tsp" },
    ],
    instructions: [
      "Soak stockfish in hot water for 15 minutes, then debone and set aside.",
      "Bleach palm oil by heating until it becomes clear — this gives the soup its signature light color.",
      "Dice onion and fry in the bleached palm oil until soft.",
      "Mix ground egusi with a little warm water to form a thick paste.",
      "Add the egusi paste to the pot in small lumps. Let it fry undisturbed for 5 minutes until it sets.",
      "Break up the egusi lumps gently and stir. Add ground crayfish and blended pepper.",
      "Add stock or water to reach your desired consistency. Add seasoning cubes and salt.",
      "Simmer for 15 minutes on low heat, stirring occasionally.",
      "Add the stockfish and cook for another 5 minutes.",
      "Wash and chop the spinach or ugu leaves. Stir into the soup and cook for 2 minutes — do not overcook the greens.",
    ],
    tips: [
      "Serve with pounded yam, fufu, or garri for an authentic experience.",
      "Bleaching the palm oil is traditional — it changes the soup's appearance and flavor profile.",
    ],
  },
  {
    title: "Fried Plantain (Dodo)",
    cuisine: "Nigerian",
    difficulty: "Easy",
    cookingTime: "15 mins",
    emoji: "🍌",
    ingredients: [
      { name: "Ripe plantain", quantity: "3", unit: "pieces" },
      { name: "Vegetable oil", quantity: "1", unit: "cup" },
      { name: "Salt", quantity: "1/4", unit: "tsp" },
    ],
    instructions: [
      "Choose ripe plantains — the skin should be yellow with black spots for maximum sweetness.",
      "Peel and slice diagonally into 1cm thick pieces.",
      "Lightly sprinkle salt over the slices.",
      "Heat oil in a deep frying pan over medium heat. Test with one slice — it should sizzle immediately.",
      "Fry plantain slices in batches, turning once, until deep golden brown on both sides (about 2-3 minutes per side).",
      "Remove and drain on paper towels.",
    ],
    tips: [
      "Don't overcrowd the pan — it lowers the oil temperature and makes them soggy.",
      "Perfect alongside jollof rice, beans, or as a standalone snack.",
    ],
  },
];

const continentalRecipes: Omit<Recipe, "id" | "servings" | "saved">[] = [
  {
    title: "Creamy Garlic Pasta",
    cuisine: "Continental",
    difficulty: "Easy",
    cookingTime: "25 mins",
    emoji: "🍝",
    ingredients: [
      { name: "Penne pasta", quantity: "400", unit: "g" },
      { name: "Heavy cream", quantity: "1", unit: "cup" },
      { name: "Garlic", quantity: "4", unit: "cloves" },
      { name: "Parmesan cheese", quantity: "1/2", unit: "cup" },
      { name: "Butter", quantity: "2", unit: "tbsp" },
      { name: "Fresh parsley", quantity: "2", unit: "tbsp" },
      { name: "Salt & pepper", quantity: "1", unit: "tsp" },
    ],
    instructions: [
      "Cook pasta in salted boiling water until al dente. Reserve 1 cup pasta water before draining.",
      "Melt butter in a large pan over medium heat. Add minced garlic and cook for 1 minute — do not brown.",
      "Pour in heavy cream and bring to a gentle simmer.",
      "Add grated Parmesan and stir until melted and smooth.",
      "Toss in the drained pasta. Add pasta water gradually until you reach a silky consistency.",
      "Season with salt and pepper. Garnish with fresh parsley.",
    ],
    tips: [
      "Pasta water is liquid gold — the starch helps the sauce cling to the pasta.",
      "Remove garlic from heat before it browns to avoid bitterness.",
    ],
  },
];

const asianRecipes: Omit<Recipe, "id" | "servings" | "saved">[] = [
  {
    title: "Chicken Stir-Fry",
    cuisine: "Asian",
    difficulty: "Easy",
    cookingTime: "20 mins",
    emoji: "🥡",
    ingredients: [
      { name: "Chicken breast", quantity: "500", unit: "g" },
      { name: "Soy sauce", quantity: "3", unit: "tbsp" },
      { name: "Sesame oil", quantity: "1", unit: "tbsp" },
      { name: "Ginger (fresh)", quantity: "1", unit: "inch" },
      { name: "Garlic", quantity: "3", unit: "cloves" },
      { name: "Bell peppers", quantity: "2", unit: "medium" },
      { name: "Broccoli", quantity: "1", unit: "cup" },
      { name: "Cornstarch", quantity: "1", unit: "tbsp" },
      { name: "Rice", quantity: "2", unit: "cups" },
    ],
    instructions: [
      "Slice chicken into thin strips. Toss with 1 tbsp soy sauce and cornstarch. Let marinate 10 minutes.",
      "Cook rice according to package directions.",
      "Heat sesame oil in a wok or large pan over high heat until smoking.",
      "Stir-fry chicken in batches for 3 minutes until golden. Remove and set aside.",
      "In the same wok, stir-fry minced ginger and garlic for 30 seconds.",
      "Add sliced bell peppers and broccoli. Toss for 2-3 minutes — keep them crunchy.",
      "Return chicken to the wok. Add remaining soy sauce and toss everything together.",
      "Serve immediately over steamed rice.",
    ],
    tips: [
      "The secret to stir-fry is high heat and fast movement — don't let anything sit still.",
      "Cut all ingredients before you start cooking — it moves fast.",
    ],
  },
];

const fastFoodRecipes: Omit<Recipe, "id" | "servings" | "saved">[] = [
  {
    title: "Loaded Chicken Burger",
    cuisine: "Fast Food",
    difficulty: "Easy",
    cookingTime: "20 mins",
    emoji: "🍔",
    ingredients: [
      { name: "Chicken breast", quantity: "2", unit: "pieces" },
      { name: "Burger buns", quantity: "2", unit: "pieces" },
      { name: "Lettuce", quantity: "4", unit: "leaves" },
      { name: "Tomato", quantity: "1", unit: "large" },
      { name: "Mayonnaise", quantity: "3", unit: "tbsp" },
      { name: "Hot sauce", quantity: "1", unit: "tsp" },
      { name: "Flour", quantity: "1/2", unit: "cup" },
      { name: "Egg", quantity: "1", unit: "piece" },
      { name: "Breadcrumbs", quantity: "1", unit: "cup" },
      { name: "Oil for frying", quantity: "2", unit: "cups" },
    ],
    instructions: [
      "Butterfly the chicken breasts so they're an even thickness. Season with salt and pepper.",
      "Set up a breading station: flour, beaten egg, and breadcrumbs in separate bowls.",
      "Coat each chicken piece: flour → egg → breadcrumbs. Press firmly.",
      "Heat oil to 175°C (350°F). Fry chicken for 4-5 minutes per side until golden and cooked through.",
      "Toast burger buns lightly in a dry pan.",
      "Mix mayonnaise with hot sauce for a spicy mayo.",
      "Assemble: bottom bun → lettuce → fried chicken → tomato slice → spicy mayo → top bun.",
    ],
    tips: [
      "Double-coat for extra crunch: dip in egg then breadcrumbs twice.",
      "Let the chicken rest for 2 minutes after frying before assembling.",
    ],
  },
];

const allRecipes = {
  nigerian: nigerianRecipes,
  continental: continentalRecipes,
  asian: asianRecipes,
  fastfood: fastFoodRecipes,
};

function matchesIngredients(
  recipe: Omit<Recipe, "id" | "servings" | "saved">,
  userIngredients: string[],
): number {
  const lower = userIngredients.map((i) => i.toLowerCase());
  let matches = 0;
  for (const ing of recipe.ingredients) {
    if (
      lower.some(
        (u) =>
          ing.name.toLowerCase().includes(u) ||
          u.includes(ing.name.toLowerCase()),
      )
    ) {
      matches++;
    }
  }
  return matches;
}

function adjustForServings(
  recipe: Omit<Recipe, "id" | "servings" | "saved">,
  servings: number,
): Recipe["ingredients"] {
  const baseServings = 2;
  const ratio = servings / baseServings;
  return recipe.ingredients.map((ing) => {
    const numMatch = ing.quantity.match(/^[\d.\/]+/);
    if (numMatch) {
      const parts = ing.quantity.split("/");
      let num: number;
      if (parts.length === 2) {
        num = parseFloat(parts[0]) / parseFloat(parts[1]);
      } else {
        num = parseFloat(parts[0]);
      }
      const adjusted = Math.round(num * ratio * 10) / 10;
      return { ...ing, quantity: String(adjusted) };
    }
    return ing;
  });
}

export async function generateRecipe(
  ingredients: string[],
  cuisine: Cuisine,
  dietaryPrefs: DietaryPref[],
  servings: number,
): Promise<Recipe> {
  // For now, use local recipe database as fallback
  // TODO: Integrate with a different AI service or use the local recipes

  const recipes = allRecipes[cuisine];

  if (recipes.length === 0) {
    throw new Error("No recipes available for this cuisine");
  }

  // Find best matching recipe based on ingredients
  let bestRecipe = recipes[0];
  let bestScore = 0;

  for (const recipe of recipes) {
    const score = matchesIngredients(recipe, ingredients);
    if (score > bestScore) {
      bestScore = score;
      bestRecipe = recipe;
    }
  }

  // If no ingredients match, just return the first recipe
  if (bestScore === 0 && ingredients.length > 0) {
    console.log("No matching ingredients found, using default recipe");
  }

  // Create the final recipe with ID and servings
  const finalRecipe: Recipe = {
    ...bestRecipe,
    id: crypto.randomUUID(),
    servings,
    ingredients: adjustForServings(bestRecipe, servings),
    saved: false,
  };

  return finalRecipe;
}

export function getSuggestions(
  ingredients: string[],
  cuisine: Cuisine,
): string[] {
  const suggestions: Record<Cuisine, string[]> = {
    nigerian: [
      "palm oil",
      "crayfish",
      "scotch bonnet pepper",
      "onion",
      "seasoning cubes",
      "garri",
      "yam",
      "plantain",
      "ugu leaves",
      "stockfish",
    ],
    continental: [
      "garlic",
      "butter",
      "parmesan",
      "heavy cream",
      "olive oil",
      "herbs",
      "mushrooms",
      "wine",
    ],
    asian: [
      "soy sauce",
      "ginger",
      "sesame oil",
      "rice vinegar",
      "chili flakes",
      "tofu",
      "noodles",
      "coconut milk",
    ],
    fastfood: [
      "cheese",
      "lettuce",
      "mayo",
      "ketchup",
      "pickles",
      "onion rings",
      "bacon",
    ],
  };

  const lower = ingredients.map((i) => i.toLowerCase());
  return suggestions[cuisine]
    .filter((s) => !lower.some((i) => i.includes(s) || s.includes(i)))
    .slice(0, 4);
}
