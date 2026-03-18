import { Minus, Plus } from "lucide-react";

interface PortionSelectorProps {
  servings: number;
  onChange: (servings: number) => void;
}

export function PortionSelector({ servings, onChange }: PortionSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-muted-foreground font-body">
        Portions
      </label>
      <div className="flex items-center gap-3">
        <button
          onClick={() => onChange(Math.max(1, servings - 1))}
          disabled={servings <= 1}
          className="w-9 h-9 rounded-full border border-border bg-card flex items-center justify-center hover:border-primary/50 disabled:opacity-30 transition-colors"
        >
          <Minus className="w-4 h-4" />
        </button>
        <span className="text-lg font-medium tabular-nums w-16 text-center font-display">
          {servings} <span className="text-sm text-muted-foreground font-body">{servings === 1 ? "person" : "people"}</span>
        </span>
        <button
          onClick={() => onChange(Math.min(12, servings + 1))}
          disabled={servings >= 12}
          className="w-9 h-9 rounded-full border border-border bg-card flex items-center justify-center hover:border-primary/50 disabled:opacity-30 transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
