import { useState, KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus } from "lucide-react";

interface IngredientInputProps {
  ingredients: string[];
  onAdd: (ingredient: string) => void;
  onRemove: (index: number) => void;
  suggestions?: string[];
  onAddSuggestion?: (suggestion: string) => void;
}

export function IngredientInput({ ingredients, onAdd, onRemove, suggestions = [], onAddSuggestion }: IngredientInputProps) {
  const [value, setValue] = useState("");

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && value.trim()) {
      e.preventDefault();
      onAdd(value.trim());
      setValue("");
    }
    if (e.key === "Backspace" && value === "" && ingredients.length > 0) {
      onRemove(ingredients.length - 1);
    }
  };

  const handleAdd = () => {
    if (value.trim()) {
      onAdd(value.trim());
      setValue("");
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-muted-foreground font-body">
        What's in your pantry?
      </label>
      <div className="flex flex-wrap gap-2 p-4 bg-card rounded-2xl border border-border focus-within:ring-2 ring-primary/20 transition-all shadow-warm">
        <AnimatePresence mode="popLayout">
          {ingredients.map((ing, i) => (
            <motion.span
              key={ing + i}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="flex items-center gap-1 px-3 py-1.5 bg-primary/10 text-foreground rounded-full text-sm font-medium"
            >
              {ing}
              <button
                onClick={() => onRemove(i)}
                className="ml-1 hover:text-primary transition-colors"
                aria-label={`Remove ${ing}`}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.span>
          ))}
        </AnimatePresence>
        <div className="flex items-center gap-2 flex-1 min-w-[140px]">
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={ingredients.length === 0 ? "Type an ingredient and press Enter..." : "Add more..."}
            className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground font-body text-sm"
          />
          <button
            onClick={handleAdd}
            disabled={!value.trim()}
            className="p-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {suggestions.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground font-body">Suggested additions:</p>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => onAddSuggestion?.(s)}
                className="px-3 py-1 text-xs font-medium border border-dashed border-primary/30 text-primary rounded-full hover:bg-primary/5 hover:border-primary/50 transition-all font-body"
              >
                + {s}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
