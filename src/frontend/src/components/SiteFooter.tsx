import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { SiInstagram, SiTiktok, SiX, SiYoutube } from "react-icons/si";
import { toast } from "sonner";

const SHOP_LINKS = [
  "New Arrivals",
  "Best Sellers",
  "Custom Stickers",
  "Sticker Packs",
  "Themes",
];
const HELP_LINKS = ["FAQ", "Shipping", "Returns", "Contact", "About"];

export function SiteFooter() {
  const [email, setEmail] = useState("");

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success("Welcome to the Sticker Club! 🎉");
    setEmail("");
  };

  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);

  return (
    <footer className="relative overflow-hidden border-t-4 border-stickify-dark bg-stickify-dark text-white">
      {/* Color band at top */}
      <div className="w-full h-4 flex">
        <div className="flex-1 bg-stickify-teal" />
        <div className="flex-1 bg-stickify-pink" />
        <div className="flex-1 bg-stickify-yellow" />
        <div className="flex-1 bg-stickify-orange" />
        <div className="flex-1 bg-stickify-blue" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Logo & about */}
        <div>
          <h2 className="font-fredoka text-3xl text-stickify-yellow mb-3">
            Stickify 🎉
          </h2>
          <p className="font-nunito text-white/70 text-sm mb-4">
            The internet&apos;s funniest & most-loved sticker shop. Stick your
            personality everywhere!
          </p>
          <div className="flex gap-3">
            {[
              { icon: <SiInstagram size={20} />, label: "Instagram" },
              { icon: <SiX size={20} />, label: "X" },
              { icon: <SiTiktok size={20} />, label: "TikTok" },
              { icon: <SiYoutube size={20} />, label: "YouTube" },
            ].map(({ icon, label }) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                className="w-10 h-10 rounded-full border-2 border-white/30 flex items-center justify-center hover:bg-white/20 transition-colors"
                data-ocid="footer.link"
              >
                {icon}
              </button>
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="font-fredoka text-stickify-teal text-lg mb-3">
              Shop
            </h3>
            <ul className="space-y-2 font-nunito text-sm text-white/70">
              {SHOP_LINKS.map((l) => (
                <li key={l}>
                  <button
                    type="button"
                    className="hover:text-white transition-colors"
                    data-ocid="footer.link"
                  >
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-fredoka text-stickify-pink text-lg mb-3">
              Help
            </h3>
            <ul className="space-y-2 font-nunito text-sm text-white/70">
              {HELP_LINKS.map((l) => (
                <li key={l}>
                  <button
                    type="button"
                    className="hover:text-white transition-colors"
                    data-ocid="footer.link"
                  >
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-fredoka text-stickify-yellow text-xl mb-2">
            Join the Sticker Club! 🎪
          </h3>
          <p className="font-nunito text-white/70 text-sm mb-4">
            Get early access, exclusive drops, and a 10% off coupon!
          </p>
          <form onSubmit={handleNewsletter} className="flex gap-2">
            <Input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-white/10 border-2 border-white/30 text-white placeholder:text-white/40 font-nunito focus-visible:ring-stickify-teal"
              data-ocid="newsletter.input"
            />
            <Button
              type="submit"
              className="bg-stickify-pink hover:bg-stickify-pink/80 text-white font-fredoka border-2 border-white/30 shrink-0 rounded-full"
              data-ocid="newsletter.submit_button"
            >
              Join!
            </Button>
          </form>
        </div>
      </div>

      <div className="border-t border-white/20 py-4 px-6 flex flex-col md:flex-row items-center justify-between gap-2 text-white/50 font-nunito text-sm">
        <span>
          © {year} Created by{" "}
          <span className="text-stickify-yellow font-bold">Ayub</span> · Built
          with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-stickify-teal hover:text-white transition-colors"
          >
            caffeine.ai
          </a>
        </span>
        <span>🎉 Stickify — Stick your vibe!</span>
      </div>
    </footer>
  );
}
