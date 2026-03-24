import { type ReactNode, createContext, useContext, useState } from "react";
import type { Sticker } from "../backend.d";

export interface CartItem {
  sticker: Sticker;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (sticker: Sticker) => void;
  removeItem: (id: bigint) => void;
  updateQuantity: (id: bigint, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const addItem = (sticker: Sticker) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.sticker.id === sticker.id);
      if (existing) {
        return prev.map((i) =>
          i.sticker.id === sticker.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [...prev, { sticker, quantity: 1 }];
    });
    setIsOpen(true);
  };

  const removeItem = (id: bigint) => {
    setItems((prev) => prev.filter((i) => i.sticker.id !== id));
  };

  const updateQuantity = (id: bigint, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.sticker.id === id ? { ...i, quantity } : i)),
    );
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce(
    (sum, i) => sum + Number(i.sticker.price) * i.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isOpen,
        setIsOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
