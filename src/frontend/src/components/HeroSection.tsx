import { motion } from "motion/react";

interface Props {
  onShopNow: () => void;
}

const floatingStickers = [
  { emoji: "😺", delay: 0, cls: "animate-float top-10 right-[15%] text-7xl" },
  {
    emoji: "🍔",
    delay: 0.5,
    cls: "animate-float2 top-20 right-[32%] text-6xl",
  },
  {
    emoji: "🍕",
    delay: 1,
    cls: "animate-float3 bottom-16 right-[18%] text-7xl",
  },
  { emoji: "🐼", delay: 0.3, cls: "animate-float top-32 right-[8%] text-6xl" },
  {
    emoji: "⭐",
    delay: 0.7,
    cls: "animate-spin-slow top-6 right-[42%] text-4xl",
  },
  {
    emoji: "💥",
    delay: 0.2,
    cls: "animate-float2 bottom-24 right-[36%] text-5xl",
  },
];

const confettiItems = [
  { icon: "🔴", top: "10%", left: "5%", rotate: "0deg" },
  { icon: "🟡", top: "23%", left: "12%", rotate: "35deg" },
  { icon: "🟢", top: "36%", left: "19%", rotate: "70deg" },
  { icon: "🔵", top: "49%", left: "26%", rotate: "105deg" },
  { icon: "🟣", top: "62%", left: "33%", rotate: "140deg" },
  { icon: "🟠", top: "75%", left: "40%", rotate: "175deg" },
];

export function HeroSection({ onShopNow }: Props) {
  return (
    <section className="relative overflow-hidden bg-background min-h-[520px] flex items-center">
      {/* Wavy edge decorations */}
      <div
        className="absolute top-0 left-0 w-32 h-full"
        style={{
          background:
            "linear-gradient(to bottom, oklch(0.76 0.12 195), oklch(0.65 0.25 340), oklch(0.84 0.16 80))",
          clipPath: "polygon(0 0, 60% 0, 100% 50%, 60% 100%, 0 100%)",
          opacity: 0.35,
        }}
      />
      <div
        className="absolute top-0 right-0 w-32 h-full"
        style={{
          background:
            "linear-gradient(to bottom, oklch(0.84 0.16 80), oklch(0.72 0.2 45), oklch(0.65 0.25 340))",
          clipPath: "polygon(40% 0, 100% 0, 100% 100%, 40% 100%, 0 50%)",
          opacity: 0.35,
        }}
      />

      {/* Scattered mini confetti */}
      <div className="absolute inset-0 pointer-events-none select-none">
        {confettiItems.map((c) => (
          <span
            key={c.icon}
            className="absolute text-xl opacity-30"
            style={{
              top: c.top,
              left: c.left,
              transform: `rotate(${c.rotate})`,
            }}
          >
            {c.icon}
          </span>
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-8 w-full">
        {/* Left: copy */}
        <motion.div
          className="flex-1 z-10"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block bg-stickify-yellow border-4 border-stickify-dark text-stickify-dark font-fredoka text-sm px-4 py-1 rounded-full shadow-sticker mb-4 rotate-[-2deg]">
            🎊 NEW DROPS EVERY WEEK!
          </div>
          <h1 className="font-fredoka text-5xl md:text-6xl text-stickify-dark leading-tight mb-4">
            STICKERS FOR
            <br />
            <span className="text-stickify-pink">EVERY MOOD</span> 🤩
          </h1>
          <p className="font-nunito text-lg text-foreground/70 mb-8 max-w-md">
            Hundreds of hilarious, cute & quirky stickers for laptops, water
            bottles, phones, and everything in between!
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onShopNow}
              className="bg-stickify-teal hover:bg-stickify-teal/80 text-white font-fredoka text-xl px-8 py-4 rounded-full border-4 border-stickify-dark shadow-sticker-lg transition-transform hover:scale-105 active:scale-95"
              data-ocid="hero.primary_button"
            >
              SHOP NOW →
            </button>
            <div className="relative">
              <div
                className="bg-stickify-yellow border-4 border-stickify-dark text-stickify-dark font-fredoka text-sm px-4 py-2 rounded-2xl shadow-sticker rotate-3"
                style={{
                  clipPath:
                    "polygon(0% 0%, 90% 0%, 100% 40%, 90% 100%, 0% 100%)",
                }}
              >
                Stick Your Vibe! 😎
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6 mt-8 flex-wrap">
            <div className="flex items-center gap-2 font-nunito text-sm font-bold">
              <span className="text-2xl">🚀</span> Free shipping over $25
            </div>
            <div className="flex items-center gap-2 font-nunito text-sm font-bold">
              <span className="text-2xl">💯</span> 500+ unique designs
            </div>
          </div>
        </motion.div>

        {/* Right: floating stickers */}
        <motion.div
          className="hidden md:block flex-1 relative h-80"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {floatingStickers.map((s) => (
            <span
              key={s.emoji}
              className={`absolute ${s.cls} select-none cursor-default`}
              style={{
                animationDelay: `${s.delay}s`,
                filter: "drop-shadow(3px 3px 0 rgba(0,0,0,0.2))",
              }}
            >
              {s.emoji}
            </span>
          ))}
          <img
            src="/assets/generated/stickify-hero.dim_800x500.png"
            alt="Fun stickers collage"
            className="absolute inset-0 w-full h-full object-contain opacity-40 pointer-events-none"
          />
        </motion.div>
      </div>
    </section>
  );
}
