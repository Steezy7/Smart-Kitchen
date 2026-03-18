import { motion } from "framer-motion";
import type { Cuisine } from "@/lib/recipe-generator";

const cuisines: { value: Cuisine; label: string; emoji: string }[] = [
  { value: "nigerian", label: "Nigerian", emoji: "🇳🇬" },
  { value: "continental", label: "Continental", emoji: "🍽️" },
  { value: "asian", label: "Asian", emoji: "🥢" },
  { value: "fastfood", label: "Fast Food", emoji: "🍟" },
];

interface CuisineSelectorProps {
  selected: Cuisine;
  onChange: (cuisine: Cuisine) => void;
}

export function CuisineSelector({ selected, onChange }: CuisineSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-muted-foreground font-body">
        Cuisine
      </label>
      <div className="flex flex-wrap gap-2">
        {cuisines.map((c) => (
          <button
            key={c.value}
            onClick={() => onChange(c.value)}
            className="relative px-4 py-2 rounded-full text-sm font-medium transition-colors font-body"
          >
            {selected === c.value && (
              <motion.div
                layoutId="cuisine-pill"
                className="absolute inset-0 bg-primary rounded-full shadow-warm-lg"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className={`relative z-10 flex items-center gap-1.5 ${selected === c.value ? "text-primary-foreground" : "text-foreground"}`}>
              {c.emoji} {c.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
