import { Download, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { CATEGORIES, type Sticker, stickers } from "./data/stickers";

interface FloatingHeart {
  id: number;
  x: number;
  emoji: string;
}

function downloadSticker(sticker: Sticker) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "white";
  ctx.beginPath();
  ctx.arc(256, 256, 250, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = "300px serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(sticker.emoji, 256, 280);
  const link = document.createElement("a");
  link.download = `${sticker.name.replace(/\s+/g, "-").toLowerCase()}-sticker.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

const HEART_EMOJIS = [
  "\u2764\uFE0F",
  "\uD83D\uDC95",
  "\u2728",
  "\uD83C\uDF89",
  "\uD83D\uDC96",
  "\u2B50",
  "\uD83C\uDF1F",
  "\uD83D\uDCAB",
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);
  const heartIdRef = useRef(0);

  const handleDownload = useCallback(
    (sticker: Sticker, e: React.MouseEvent) => {
      downloadSticker(sticker);
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const newHearts: FloatingHeart[] = Array.from({ length: 6 }, () => {
        heartIdRef.current += 1;
        return {
          id: heartIdRef.current,
          x: rect.left + rect.width / 2 + (Math.random() - 0.5) * 120,
          emoji: HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)],
        };
      });
      setHearts((prev) => [...prev, ...newHearts]);
      setTimeout(() => {
        setHearts((prev) =>
          prev.filter((h) => !newHearts.some((nh) => nh.id === h.id)),
        );
      }, 2500);
    },
    [],
  );

  const filtered = stickers.filter((s) => {
    const matchCat = activeCategory === "all" || s.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchSearch =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.tags.some((t) => t.includes(q)) ||
      s.category.includes(q);
    return matchCat && matchSearch;
  });

  const currentYear = new Date().getFullYear();

  return (
    <div
      className="min-h-screen relative"
      style={{
        fontFamily: "'Comic Sans MS', cursive, sans-serif",
        background:
          "linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #f9ca24)",
        backgroundSize: "400% 400%",
        animation: "gradientShift 8s ease infinite",
      }}
    >
      {/* Floating hearts overlay */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: 9999 }}
      >
        <AnimatePresence>
          {hearts.map((heart) => (
            <motion.span
              key={heart.id}
              initial={{ opacity: 1, y: 0, scale: 1, x: heart.x }}
              animate={{ opacity: 0, y: -300, scale: 0.5, rotate: 360 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="fixed text-2xl"
              style={{ bottom: "40%", left: 0, x: heart.x }}
            >
              {heart.emoji}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>

      {/* Header */}
      <header className="text-center py-10 px-4">
        <motion.h1
          className="text-5xl md:text-7xl font-extrabold text-white mb-3"
          style={{
            textShadow: "3px 3px 6px rgba(0,0,0,0.5)",
            animation: "bounce 2s infinite",
          }}
        >
          \uD83D\uDE02 Free Stickers! \uD83D\uDE02
        </motion.h1>
        <p
          className="text-white text-xl md:text-2xl mb-4"
          style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.4)" }}
        >
          Download any sticker \u2014 100% FREE, forever! \uD83C\uDF89
        </p>
        <div
          className="inline-block px-6 py-2 rounded-full font-bold text-lg"
          style={{ background: "rgba(255,255,255,0.9)", color: "#ff6b6b" }}
        >
          \uD83C\uDF1F {stickers.length}+ Free Stickers!
        </div>
      </header>

      {/* Search */}
      <div className="max-w-2xl mx-auto px-4 mb-6">
        <div className="relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            data-ocid="sticker.search_input"
            type="text"
            placeholder="Search stickers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-12 py-4 rounded-full text-lg border-0 outline-none"
            style={{
              background: "rgba(255,255,255,0.95)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
              fontFamily: "'Comic Sans MS', cursive",
            }}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter */}
      <div className="px-4 mb-6">
        <div
          className="flex gap-3 overflow-x-auto pb-3 max-w-7xl mx-auto"
          style={{ scrollbarWidth: "none" }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              data-ocid="sticker.tab"
              onClick={() => setActiveCategory(cat.id)}
              className="flex-shrink-0 px-5 py-2 rounded-full font-bold text-sm transition-all duration-200 whitespace-nowrap"
              style={{
                background:
                  activeCategory === cat.id
                    ? "rgba(255,255,255,1)"
                    : "rgba(255,255,255,0.6)",
                color: activeCategory === cat.id ? "#ff6b6b" : "#333",
                boxShadow:
                  activeCategory === cat.id
                    ? "0 4px 15px rgba(0,0,0,0.2)"
                    : "0 2px 8px rgba(0,0,0,0.1)",
                transform:
                  activeCategory === cat.id ? "scale(1.05)" : "scale(1)",
                fontFamily: "'Comic Sans MS', cursive",
              }}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sticker Count */}
      <div className="text-center mb-4">
        <span
          className="text-white font-bold text-lg"
          style={{ textShadow: "1px 1px 3px rgba(0,0,0,0.4)" }}
        >
          Showing {filtered.length} stickers
        </span>
      </div>

      {/* Sticker Grid */}
      <main className="max-w-7xl mx-auto px-4 pb-16">
        {filtered.length === 0 ? (
          <div data-ocid="sticker.empty_state" className="text-center py-20">
            <div className="text-8xl mb-4">\uD83D\uDD0D</div>
            <p
              className="text-white text-2xl font-bold"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.4)" }}
            >
              No stickers found!
            </p>
            <p className="text-white text-lg opacity-80">
              Try a different search term
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {filtered.map((sticker, idx) => (
              <StickerCard
                key={sticker.id}
                sticker={sticker}
                index={idx}
                onDownload={handleDownload}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer
        className="text-center py-8 px-4"
        style={{ background: "rgba(0,0,0,0.2)" }}
      >
        <p
          className="text-white text-lg font-bold mb-2"
          style={{ textShadow: "1px 1px 3px rgba(0,0,0,0.5)" }}
        >
          \uD83D\uDE02 All stickers are FREE to download! Share the fun!
          \uD83D\uDE02
        </p>
        <p className="text-white opacity-80 text-sm">
          &copy; {currentYear}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:no-underline"
          >
            Built with love using caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}

function StickerCard({
  sticker,
  index,
  onDownload,
}: {
  sticker: Sticker;
  index: number;
  onDownload: (s: Sticker, e: React.MouseEvent) => void;
}) {
  const rotation = index % 2 === 0 ? "-2deg" : "2deg";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.02, 0.5) }}
      whileHover={{ rotate: 0, scale: 1.06, y: -4 }}
      data-ocid="sticker.card"
      className="flex flex-col items-center text-center p-4 cursor-pointer select-none"
      style={{
        background: "rgba(255,255,255,0.95)",
        borderRadius: "25px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
        transform: `rotate(${rotation})`,
        transition: "box-shadow 0.3s ease",
        fontFamily: "'Comic Sans MS', cursive",
      }}
    >
      <span
        className="block mb-2 leading-none"
        style={{
          fontSize: "3.5rem",
          animation: "wiggle 2s infinite",
          animationDelay: `${(index % 5) * 0.4}s`,
        }}
      >
        {sticker.emoji}
      </span>
      <p className="font-bold text-gray-800 text-sm mb-1 leading-tight">
        {sticker.name}
      </p>
      <p className="text-gray-500 text-xs italic mb-3 leading-tight line-clamp-1">
        {sticker.description}
      </p>
      <button
        type="button"
        data-ocid="sticker.button"
        onClick={(e) => onDownload(sticker, e)}
        className="flex items-center gap-1.5 px-4 py-2 rounded-full font-bold text-white text-sm transition-all duration-200 hover:-translate-y-1 active:translate-y-0"
        style={{
          background: "linear-gradient(45deg, #ff6b6b, #f7931e)",
          boxShadow: "0 4px 12px rgba(255,107,107,0.4)",
          fontFamily: "'Comic Sans MS', cursive",
        }}
      >
        <Download size={14} />
        Free!
      </button>
    </motion.div>
  );
}
