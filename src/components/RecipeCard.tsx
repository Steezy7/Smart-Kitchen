import { motion } from "framer-motion";
import { Heart, Clock, ChefHat, Users, Copy, RefreshCw, Check } from "lucide-react";
import { useState } from "react";
import type { Recipe } from "@/lib/recipe-generator";

interface RecipeCardProps {
  recipe: Recipe;
  onSave: () => void;
  onRegenerate: () => void;
  isRegenerating?: boolean;
}

export function RecipeCard({ recipe, onSave, onRegenerate, isRegenerating }: RecipeCardProps) {
  const [copied, setCopied] = useState(false);

  const copyRecipe = () => {
    const text = [
      `${recipe.emoji} ${recipe.title}`,
      `Cuisine: ${recipe.cuisine} | Difficulty: ${recipe.difficulty} | Time: ${recipe.cookingTime} | Serves: ${recipe.servings}`,
      "",
      "INGREDIENTS:",
      ...recipe.ingredients.map((i) => `• ${i.quantity} ${i.unit} ${i.name}`),
      "",
      "INSTRUCTIONS:",
      ...recipe.instructions.map((s, i) => `${i + 1}. ${s}`),
      "",
      ...(recipe.tips.length > 0 ? ["TIPS:", ...recipe.tips.map((t) => `💡 ${t}`)] : []),
    ].join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const difficultyColor = {
    Easy: "text-green-700 bg-green-50",
    Medium: "text-amber-700 bg-amber-50",
    Hard: "text-red-700 bg-red-50",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      className="bg-card rounded-[32px] shadow-warm-xl overflow-hidden"
    >
      {/* Header */}
      <div className="sticky top-0 bg-card/80 backdrop-blur-md z-10 px-6 sm:px-8 pt-6 pb-4 border-b border-border/50">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-3xl mb-2 block">{recipe.emoji}</span>
            <h2 className="text-2xl sm:text-3xl font-display text-foreground">{recipe.title}</h2>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              onClick={onSave}
              className="p-2.5 rounded-full bg-card border border-border hover:border-primary/50 transition-colors"
              aria-label={recipe.saved ? "Unsave recipe" : "Save recipe"}
            >
              <Heart className={`w-5 h-5 ${recipe.saved ? "fill-primary text-primary" : "text-muted-foreground"}`} />
            </button>
            <button
              onClick={copyRecipe}
              className="p-2.5 rounded-full bg-card border border-border hover:border-primary/50 transition-colors"
              aria-label="Copy recipe"
            >
              {copied ? <Check className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5 text-muted-foreground" />}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mt-4 text-sm font-body">
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Clock className="w-4 h-4" /> <strong className="text-foreground tabular-nums">{recipe.cookingTime}</strong>
          </span>
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Users className="w-4 h-4" /> <strong className="text-foreground tabular-nums">{recipe.servings} {recipe.servings === 1 ? "person" : "people"}</strong>
          </span>
          <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${difficultyColor[recipe.difficulty]}`}>
            <ChefHat className="w-3.5 h-3.5" /> {recipe.difficulty}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="px-6 sm:px-8 py-6 space-y-8">
        {/* Ingredients */}
        <section>
          <h3 className="text-lg font-display text-foreground mb-4">Ingredients</h3>
          <ul className="space-y-2">
            {recipe.ingredients.map((ing, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06, ease: [0.23, 1, 0.32, 1] }}
                className="flex items-baseline gap-3 text-sm font-body"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-1.5" />
                <span>
                  <strong className="tabular-nums">{ing.quantity} {ing.unit}</strong>{" "}
                  <span className="text-muted-foreground">{ing.name}</span>
                </span>
              </motion.li>
            ))}
          </ul>
        </section>

        {/* Instructions */}
        <section>
          <h3 className="text-lg font-display text-foreground mb-4">Instructions</h3>
          <ol className="space-y-4">
            {recipe.instructions.map((step, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.06, ease: [0.23, 1, 0.32, 1] }}
                className="flex gap-4 text-sm font-body"
              >
                <span className="text-3xl font-display text-primary/15 leading-none tabular-nums shrink-0 select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-foreground pt-1">{step}</p>
              </motion.li>
            ))}
          </ol>
        </section>

        {/* Tips */}
        {recipe.tips.length > 0 && (
          <section className="bg-accent/10 rounded-2xl p-5">
            <h3 className="text-sm font-medium text-foreground mb-3 font-body">💡 Chef's Tips</h3>
            <ul className="space-y-2">
              {recipe.tips.map((tip, i) => (
                <li key={i} className="text-sm text-muted-foreground font-body">{tip}</li>
              ))}
            </ul>
          </section>
        )}

        {/* Regenerate */}
        <div className="pt-2">
          <button
            onClick={onRegenerate}
            disabled={isRegenerating}
            className="w-full py-3 px-6 rounded-2xl border border-border bg-card text-foreground font-medium text-sm font-body hover:border-primary/50 hover:bg-primary/5 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isRegenerating ? "animate-spin" : ""}`} />
            Generate a different version
          </button>
        </div>
      </div>
    </motion.div>
  );
}
