import { motion } from "framer-motion";

export function LoadingState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-[32px] shadow-warm-xl overflow-hidden"
    >
      <div className="p-8 space-y-6">
        <div className="flex items-center gap-3">
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-2xl"
          >
            🍳
          </motion.span>
          <p className="text-lg font-display text-foreground">Simmering...</p>
        </div>

        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="space-y-2">
              <div
                className="h-4 rounded-full bg-gradient-to-r from-muted via-accent/20 to-muted animate-shimmer"
                style={{ width: `${70 + i * 10}%` }}
              />
              <div
                className="h-3 rounded-full bg-gradient-to-r from-muted via-accent/20 to-muted animate-shimmer"
                style={{ width: `${40 + i * 15}%`, animationDelay: `${i * 0.2}s` }}
              />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
