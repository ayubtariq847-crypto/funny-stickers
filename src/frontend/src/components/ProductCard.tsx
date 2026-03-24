import { ShoppingCart, Star } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import type { Sticker } from "../backend.d";
import { useCart } from "../context/CartContext";

interface Props {
  sticker: Sticker;
  index: number;
}

const CARD_COLORS = [
  "border-stickify-teal",
  "border-stickify-pink",
  "border-stickify-yellow",
  "border-stickify-orange",
  "border-stickify-blue",
];

const STAR_KEYS = ["s1", "s2", "s3", "s4", "s5"];

export function ProductCard({ sticker, index }: Props) {
  const { addItem } = useCart();
  const rating = Number(sticker.rating);
  const price = (Number(sticker.price) / 100).toFixed(2);
  const reviewCount = Number(sticker.reviewCount);
  const borderColor = CARD_COLORS[index % CARD_COLORS.length];

  const handleAdd = () => {
    addItem(sticker);
    toast.success(`${sticker.name} added to cart! 🎉`, {
      style: { fontFamily: "'Nunito', sans-serif", fontWeight: 700 },
    });
  };

  return (
    <motion.article
      className={`sticker-card bg-card rounded-2xl border-4 ${borderColor} shadow-sticker overflow-hidden flex flex-col`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 4) * 0.1 }}
      data-ocid={`products.item.${index + 1}`}
    >
      {/* Emoji preview */}
      <div className="bg-muted flex items-center justify-center h-40 text-7xl select-none relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 text-9xl flex items-center justify-center pointer-events-none">
          {sticker.emoji}
        </div>
        <span className="relative z-10 filter drop-shadow-lg">
          {sticker.emoji}
        </span>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs font-fredoka text-stickify-teal uppercase tracking-wide mb-1">
          {sticker.category}
        </span>
        <h3 className="font-nunito font-extrabold text-base text-foreground leading-tight mb-2 line-clamp-2">
          {sticker.name}
        </h3>

        {/* Stars */}
        <div className="flex items-center gap-1 mb-3">
          {STAR_KEYS.map((k, i) => (
            <Star
              key={k}
              size={14}
              className={
                i < rating
                  ? "fill-stickify-star text-stickify-star"
                  : "text-border fill-border"
              }
            />
          ))}
          <span className="text-xs text-muted-foreground font-nunito ml-1">
            ({reviewCount})
          </span>
        </div>

        <div className="flex items-center justify-between mt-auto gap-2">
          <span className="font-fredoka text-xl text-stickify-dark">
            ${price}
          </span>
          <button
            type="button"
            onClick={handleAdd}
            className="flex items-center gap-1 bg-stickify-dark hover:bg-stickify-dark/80 text-white font-nunito font-bold text-xs px-3 py-2 rounded-full border-2 border-stickify-dark shadow-sticker transition-transform hover:scale-105 active:scale-95"
            data-ocid={`products.item.${index + 1}`}
          >
            <ShoppingCart size={14} />
            Add to Cart
          </button>
        </div>
      </div>
    </motion.article>
  );
}
