import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Menu, Search, ShoppingCart, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useCart } from "../context/CartContext";

interface Props {
  onSearch: (q: string) => void;
  searchQuery: string;
}

export function StickerHeader({ onSearch, searchQuery }: Props) {
  const { totalItems, setIsOpen: setCartOpen } = useCart();
  const [showSearch, setShowSearch] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const navLinks = ["Shop", "New", "Themes", "Custom", "Community"];

  return (
    <header className="sticky top-0 z-50 bg-white border-b-4 border-stickify-dark shadow-sticker">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
        {/* Logo */}
        <span
          className="flex items-center gap-2 shrink-0 cursor-pointer"
          data-ocid="nav.link"
        >
          <span className="text-2xl font-fredoka text-stickify-dark tracking-tight">
            Stickify 🎉
          </span>
        </span>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 flex-1 justify-center">
          {navLinks.map((link) => (
            <button
              key={link}
              type="button"
              className="px-4 py-2 text-sm font-nunito font-bold text-foreground hover:text-stickify-teal transition-colors rounded-full hover:bg-stickify-teal/10"
              data-ocid="nav.link"
            >
              {link}
            </button>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2 shrink-0">
          <AnimatePresence>
            {showSearch && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 200, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <Input
                  placeholder="Search stickers..."
                  value={searchQuery}
                  onChange={(e) => onSearch(e.target.value)}
                  className="border-2 border-stickify-teal focus-visible:ring-stickify-teal font-nunito"
                  autoFocus
                  data-ocid="search.input"
                />
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => {
              setShowSearch(!showSearch);
              if (showSearch) onSearch("");
            }}
            className="p-2 rounded-full hover:bg-muted transition-colors"
            aria-label="Toggle search"
            data-ocid="search.toggle"
          >
            {showSearch ? <X size={20} /> : <Search size={20} />}
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative p-2 rounded-full hover:bg-muted transition-colors"
            aria-label="Open cart"
            data-ocid="cart.open_modal_button"
          >
            <ShoppingCart size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-stickify-pink text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center font-nunito">
                {totalItems}
              </span>
            )}
          </button>

          <Button
            className="hidden md:flex rounded-full bg-stickify-teal hover:bg-stickify-teal/80 text-white font-bold font-nunito border-2 border-stickify-dark shadow-sticker text-sm px-4"
            data-ocid="login.button"
          >
            Login
          </Button>

          <button
            type="button"
            className="md:hidden p-2 rounded-full hover:bg-muted"
            onClick={() => setMobileMenu(!mobileMenu)}
            data-ocid="mobile.toggle"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="overflow-hidden border-t-2 border-stickify-dark md:hidden bg-white"
          >
            <nav className="flex flex-col p-4 gap-2">
              {navLinks.map((link) => (
                <button
                  key={link}
                  type="button"
                  className="text-left px-4 py-2 font-bold font-nunito hover:bg-muted rounded-lg"
                  data-ocid="nav.link"
                >
                  {link}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
