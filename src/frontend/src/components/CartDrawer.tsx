import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";

export function CartDrawer() {
  const {
    items,
    isOpen,
    setIsOpen,
    removeItem,
    updateQuantity,
    totalPrice,
    totalItems,
    clearCart,
  } = useCart();

  const handleCheckout = () => {
    toast.success("Order placed! Thanks for shopping at Stickify! 🎉");
    clearCart();
    setIsOpen(false);
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md flex flex-col p-0"
        data-ocid="cart.sheet"
      >
        <SheetHeader className="p-6 border-b-4 border-stickify-dark bg-stickify-teal text-white">
          <SheetTitle className="font-fredoka text-2xl text-white flex items-center gap-2">
            <ShoppingBag size={24} /> Your Cart
            {totalItems > 0 && (
              <span className="ml-auto bg-stickify-pink text-white text-sm font-bold rounded-full px-3 py-1">
                {totalItems} items
              </span>
            )}
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div
            className="flex-1 flex flex-col items-center justify-center gap-4 p-8"
            data-ocid="cart.empty_state"
          >
            <span className="text-8xl">🛒</span>
            <p className="font-fredoka text-2xl text-muted-foreground">
              Your cart is empty!
            </p>
            <p className="font-nunito text-sm text-muted-foreground text-center">
              Add some stickers to get started 🎉
            </p>
            <Button
              onClick={() => setIsOpen(false)}
              className="bg-stickify-teal hover:bg-stickify-teal/80 text-white font-fredoka border-2 border-stickify-dark shadow-sticker rounded-full px-6"
              data-ocid="cart.close_button"
            >
              Keep Shopping!
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1">
              <div className="p-4 space-y-4">
                {items.map((item, i) => (
                  <div
                    key={String(item.sticker.id)}
                    className="flex items-center gap-3 bg-muted rounded-2xl border-2 border-stickify-dark p-3"
                    data-ocid={`cart.item.${i + 1}`}
                  >
                    <span className="text-4xl shrink-0">
                      {item.sticker.emoji}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-nunito font-bold text-sm truncate">
                        {item.sticker.name}
                      </p>
                      <p className="font-fredoka text-stickify-teal text-sm">
                        ${(Number(item.sticker.price) / 100).toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.sticker.id, item.quantity - 1)
                        }
                        className="w-7 h-7 rounded-full border-2 border-stickify-dark bg-white flex items-center justify-center hover:bg-stickify-yellow transition-colors"
                        data-ocid={`cart.item.${i + 1}`}
                      >
                        <Minus size={12} />
                      </button>
                      <span className="font-fredoka text-base w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.sticker.id, item.quantity + 1)
                        }
                        className="w-7 h-7 rounded-full border-2 border-stickify-dark bg-white flex items-center justify-center hover:bg-stickify-teal hover:text-white transition-colors"
                        data-ocid={`cart.item.${i + 1}`}
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.sticker.id)}
                      className="text-destructive hover:scale-110 transition-transform ml-1"
                      aria-label="Remove item"
                      data-ocid={`cart.delete_button.${i + 1}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="p-6 border-t-4 border-stickify-dark space-y-4">
              <Separator />
              <div className="flex justify-between items-center">
                <span className="font-fredoka text-lg text-foreground">
                  Total
                </span>
                <span className="font-fredoka text-2xl text-stickify-teal">
                  ${(totalPrice / 100).toFixed(2)}
                </span>
              </div>
              <Button
                onClick={handleCheckout}
                className="w-full bg-stickify-dark hover:bg-stickify-dark/80 text-white font-fredoka text-lg py-6 rounded-full border-2 border-stickify-dark shadow-sticker-lg transition-transform hover:scale-105"
                data-ocid="cart.submit_button"
              >
                Checkout 🎉
              </Button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-full text-sm font-nunito text-muted-foreground hover:text-foreground transition-colors"
                data-ocid="cart.close_button"
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
