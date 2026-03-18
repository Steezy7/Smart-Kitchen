import { motion, AnimatePresence } from "framer-motion";
import { Heart, Clock, ChefHat, Trash2, X } from "lucide-react";
import type { Recipe } from "@/lib/recipe-generator";

interface SavedRecipesProps {
  recipes: Recipe[];
  onSelect: (recipe: Recipe) => void;
  onRemove: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function SavedRecipes({ recipes, onSelect, onRemove, isOpen, onClose }: SavedRecipesProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-background z-50 shadow-warm-xl overflow-y-auto"
          >
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-display text-foreground">Saved Recipes</h2>
                <button onClick={onClose} className="p-2 rounded-full hover:bg-muted transition-colors">
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>

              {recipes.length === 0 ? (
                <div className="text-center py-12">
                  <Heart className="w-12 h-12 text-muted mx-auto mb-3" />
                  <p className="text-muted-foreground font-body text-sm">No saved recipes yet.</p>
                  <p className="text-muted-foreground font-body text-xs mt-1">Tap the heart icon on any recipe to save it.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {recipes.map((recipe) => (
                    <motion.div
                      key={recipe.id}
                      layout
                      className="bg-card rounded-2xl p-4 shadow-warm cursor-pointer hover:shadow-warm-lg transition-shadow"
                      onClick={() => { onSelect(recipe); onClose(); }}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-xl">{recipe.emoji}</span>
                          <h3 className="font-display text-foreground mt-1">{recipe.title}</h3>
                          <div className="flex gap-3 mt-2 text-xs text-muted-foreground font-body">
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {recipe.cookingTime}</span>
                            <span className="flex items-center gap-1"><ChefHat className="w-3 h-3" /> {recipe.difficulty}</span>
                          </div>
                        </div>
                        <button
                          onClick={(e) => { e.stopPropagation(); onRemove(recipe.id); }}
                          className="p-2 rounded-full hover:bg-destructive/10 transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
