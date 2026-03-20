import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Heart, Utensils } from "lucide-react";
import { toast } from "sonner";
import { IngredientInput } from "@/components/IngredientInput";
import { CuisineSelector } from "@/components/CuisineSelector";
import { DietaryPrefs } from "@/components/DietaryPrefs";
import { PortionSelector } from "@/components/PortionSelector";
import { RecipeCard } from "@/components/RecipeCard";
import { LoadingState } from "@/components/LoadingState";
import { SavedRecipes } from "@/components/SavedRecipes";
import { generateRecipe, getSuggestions, type Recipe, type Cuisine, type DietaryPref } from "@/lib/recipe-generator";

const STORAGE_KEY = "chopchop-saved-recipes";

function loadSavedRecipes(): Recipe[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export default function Index() {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [cuisine, setCuisine] = useState<Cuisine>("nigerian");
  const [dietaryPrefs, setDietaryPrefs] = useState<DietaryPref[]>([]);
  const [servings, setServings] = useState(2);
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [savedRecipes, setSavedRecipes] = useState<Recipe[]>(loadSavedRecipes);
  const [showSaved, setShowSaved] = useState(false);

  const suggestions = ingredients.length > 0 ? getSuggestions(ingredients, cuisine) : [];

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedRecipes));
  }, [savedRecipes]);

  const handleGenerate = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = await generateRecipe(ingredients, cuisine, dietaryPrefs, servings);
      const isSaved = savedRecipes.some((r) => r.title === result.title);
      setRecipe({ ...result, saved: isSaved });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to generate recipe";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }, [ingredients, cuisine, dietaryPrefs, servings, savedRecipes]);

  const handleSave = () => {
    if (!recipe) return;
    if (recipe.saved) {
      setSavedRecipes((prev) => prev.filter((r) => r.id !== recipe.id));
      setRecipe({ ...recipe, saved: false });
    } else {
      const saved = { ...recipe, saved: true };
      setSavedRecipes((prev) => [...prev, saved]);
      setRecipe(saved);
    }
  };

  const handleRemoveSaved = (id: string) => {
    setSavedRecipes((prev) => prev.filter((r) => r.id !== id));
    if (recipe?.id === id) {
      setRecipe({ ...recipe, saved: false });
    }
  };

  const handleSelectSaved = (r: Recipe) => {
    setRecipe({ ...r, saved: true });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Utensils className="w-6 h-6 text-primary" />
            <h1 className="text-xl font-display text-foreground">Chop-Chop AI</h1>
          </div>
          <button
            onClick={() => setShowSaved(true)}
            className="relative p-2.5 rounded-full border border-border bg-card hover:border-primary/50 transition-colors"
          >
            <Heart className="w-5 h-5 text-muted-foreground" />
            {savedRecipes.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center tabular-nums font-medium">
                {savedRecipes.length}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="lg:grid lg:grid-cols-5 lg:gap-10">
          {/* Left Panel - Inputs */}
          <div className="lg:col-span-2 space-y-6 mb-8 lg:mb-0">
            <div>
              <h2 className="text-3xl sm:text-4xl font-display text-foreground mb-2">
                What's in your pantry?
              </h2>
              <p className="text-sm text-muted-foreground font-body">
                Add ingredients, pick a cuisine, and let us cook up something great.
              </p>
            </div>

            <IngredientInput
              ingredients={ingredients}
              onAdd={(ing) => setIngredients((prev) => [...prev, ing])}
              onRemove={(i) => setIngredients((prev) => prev.filter((_, idx) => idx !== i))}
              suggestions={suggestions}
              onAddSuggestion={(s) => setIngredients((prev) => [...prev, s])}
            />

            <CuisineSelector selected={cuisine} onChange={setCuisine} />
            <DietaryPrefs selected={dietaryPrefs} onChange={setDietaryPrefs} />
            <PortionSelector servings={servings} onChange={setServings} />

            {/* Generate Button */}
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handleGenerate}
              disabled={ingredients.length === 0 || isLoading}
              className="w-full py-4 rounded-2xl bg-primary text-primary-foreground font-medium text-base font-body shadow-warm-lg hover:shadow-warm-xl transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {isLoading ? "Cooking up something..." : "Start Cooking 🍳"}
            </motion.button>
          </div>

          {/* Right Panel - Recipe */}
          <div className="lg:col-span-3">
            {isLoading ? (
              <LoadingState />
            ) : recipe ? (
              <RecipeCard
                recipe={recipe}
                onSave={handleSave}
                onRegenerate={handleGenerate}
                isRegenerating={isLoading}
              />
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                  className="text-6xl mb-6"
                >
                  🥘
                </motion.div>
                <h3 className="text-xl font-display text-foreground mb-2">Ready when you are</h3>
                <p className="text-sm text-muted-foreground font-body max-w-xs">
                  Add some ingredients and hit "Start Cooking" to generate your recipe.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Saved Recipes Drawer */}
      <SavedRecipes
        recipes={savedRecipes}
        onSelect={handleSelectSaved}
        onRemove={handleRemoveSaved}
        isOpen={showSaved}
        onClose={() => setShowSaved(false)}
      />
    </div>
  );
}
