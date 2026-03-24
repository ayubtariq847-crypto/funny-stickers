import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "motion/react";
import type { Sticker } from "../backend.d";
import { ProductCard } from "./ProductCard";

const SKELETON_KEYS = ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6", "sk7", "sk8"];

interface Props {
  stickers: Sticker[];
  isLoading: boolean;
  title?: string;
}

export function ProductGrid({
  stickers,
  isLoading,
  title = "FEATURED FUN STICKERS",
}: Props) {
  return (
    <section id="products" className="py-16 px-4 max-w-7xl mx-auto">
      <motion.div
        className="text-center mb-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="font-fredoka text-4xl text-stickify-dark mb-2">
          {title} 🎨
        </h2>
        <p className="font-nunito text-muted-foreground">
          Fresh and funny — ready to stick anywhere!
        </p>
      </motion.div>

      {isLoading ? (
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          data-ocid="products.loading_state"
        >
          {SKELETON_KEYS.map((k) => (
            <div
              key={k}
              className="rounded-2xl overflow-hidden border-4 border-muted"
            >
              <Skeleton className="h-40 w-full" />
              <div className="p-4 space-y-2">
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-8 w-full" />
              </div>
            </div>
          ))}
        </div>
      ) : stickers.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-24 gap-4"
          data-ocid="products.empty_state"
        >
          <span className="text-8xl">😢</span>
          <p className="font-fredoka text-2xl text-muted-foreground">
            No stickers found!
          </p>
          <p className="font-nunito text-muted-foreground">
            Try a different search or category
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stickers.map((s, i) => (
            <ProductCard key={String(s.id)} sticker={s} index={i} />
          ))}
        </div>
      )}
    </section>
  );
}
