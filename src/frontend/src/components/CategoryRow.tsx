import { motion } from "motion/react";

const CATEGORY_MAP: Record<
  string,
  { emoji: string; label: string; color: string }
> = {
  animals: { emoji: "🐾", label: "ANIMALS", color: "bg-stickify-teal" },
  food: { emoji: "🍕", label: "FOOD", color: "bg-stickify-orange" },
  memes: { emoji: "😂", label: "MEMES", color: "bg-stickify-pink" },
  emojis: { emoji: "😊", label: "EMOJIS", color: "bg-stickify-yellow" },
  popCulture: { emoji: "🎬", label: "POP CULTURE", color: "bg-stickify-blue" },
  gaming: { emoji: "🎮", label: "GAMING", color: "bg-stickify-teal" },
  sports: { emoji: "⚽", label: "SPORTS", color: "bg-stickify-orange" },
  travel: { emoji: "✈️", label: "TRAVEL", color: "bg-stickify-blue" },
  holidays: { emoji: "🎄", label: "HOLIDAYS", color: "bg-stickify-pink" },
  random: { emoji: "🎲", label: "RANDOM", color: "bg-stickify-yellow" },
};

interface Props {
  categories: string[];
  selected: string | null;
  onSelect: (cat: string | null) => void;
}

export function CategoryRow({ categories, selected, onSelect }: Props) {
  const allCats =
    categories.length > 0 ? categories : Object.keys(CATEGORY_MAP);

  return (
    <section className="py-12 bg-white border-y-4 border-stickify-dark">
      <div className="max-w-7xl mx-auto px-4">
        <motion.h2
          className="font-fredoka text-3xl text-center text-stickify-dark mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Shop by Category 🛍️
        </motion.h2>
        <div className="flex flex-wrap justify-center gap-4">
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => onSelect(null)}
            className="flex flex-col items-center gap-2 group"
            data-ocid="category.tab"
          >
            <div
              className={`w-16 h-16 rounded-full border-4 flex items-center justify-center text-2xl transition-all shadow-sticker ${
                selected === null
                  ? "border-stickify-dark bg-stickify-dark scale-110"
                  : "border-stickify-dark bg-muted hover:scale-105"
              }`}
            >
              <span>✨</span>
            </div>
            <span
              className={`text-xs font-fredoka uppercase tracking-wide ${
                selected === null ? "text-stickify-teal" : "text-foreground"
              }`}
            >
              ALL
            </span>
          </motion.button>

          {allCats.map((cat, i) => {
            const info = CATEGORY_MAP[cat] ?? {
              emoji: "🎯",
              label: cat.toUpperCase(),
              color: "bg-stickify-teal",
            };
            return (
              <motion.button
                key={cat}
                type="button"
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                onClick={() => onSelect(cat === selected ? null : cat)}
                className="flex flex-col items-center gap-2 group"
                data-ocid="category.tab"
              >
                <div
                  className={`w-16 h-16 rounded-full border-4 flex items-center justify-center text-2xl transition-all shadow-sticker ${
                    selected === cat
                      ? `border-stickify-dark ${info.color} scale-110`
                      : `border-stickify-dark ${info.color}/40 hover:scale-105`
                  }`}
                >
                  <span>{info.emoji}</span>
                </div>
                <span
                  className={`text-xs font-fredoka uppercase tracking-wide ${
                    selected === cat ? "text-stickify-teal" : "text-foreground"
                  }`}
                >
                  {info.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
