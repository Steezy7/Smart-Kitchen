import type { DietaryPref } from "@/lib/recipe-generator";

const prefs: { value: DietaryPref; label: string; emoji: string }[] = [
  { value: "vegetarian", label: "Vegetarian", emoji: "🥬" },
  { value: "vegan", label: "Vegan", emoji: "🌱" },
  { value: "halal", label: "Halal", emoji: "🕌" },
  { value: "low-carb", label: "Low-carb", emoji: "🥩" },
  { value: "high-protein", label: "High-protein", emoji: "💪" },
];

interface DietaryPrefsProps {
  selected: DietaryPref[];
  onChange: (prefs: DietaryPref[]) => void;
}

export function DietaryPrefs({ selected, onChange }: DietaryPrefsProps) {
  const toggle = (pref: DietaryPref) => {
    if (selected.includes(pref)) {
      onChange(selected.filter((p) => p !== pref));
    } else {
      onChange([...selected, pref]);
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-muted-foreground font-body">
        Dietary preferences
      </label>
      <div className="flex flex-wrap gap-2">
        {prefs.map((p) => (
          <button
            key={p.value}
            onClick={() => toggle(p.value)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all font-body border ${
              selected.includes(p.value)
                ? "bg-accent/30 border-accent text-foreground"
                : "bg-card border-border text-muted-foreground hover:border-primary/30"
            }`}
          >
            {p.emoji} {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}
