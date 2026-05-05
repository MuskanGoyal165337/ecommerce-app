'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ICartItem, ICart } from '@/types';

interface CartContextType {
  cart: ICart;
  addToCart: (item: Omit<ICartItem, 'quantity'>, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getItemCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'shopping_cart';
const TAX_RATE = 0.18; // 18% GST
const FREE_SHIPPING_THRESHOLD = 500;
const SHIPPING_COST = 50;

function calculateTotals(items: ICartItem[]): Pick<ICart, 'subtotal' | 'tax' | 'shipping' | 'total'> {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = Math.round((subtotal + tax + shipping) * 100) / 100;

  return { subtotal, tax, shipping, total };
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<ICart>({
    items: [],
    subtotal: 0,
    tax: 0,
    shipping: 0,
    total: 0,
  });

  // Load cart from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (stored) {
      try {
        const items = JSON.parse(stored) as ICartItem[];
        setCart({ items, ...calculateTotals(items) });
      } catch {
        localStorage.removeItem(CART_STORAGE_KEY);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  const saveCart = useCallback((items: ICartItem[]) => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    setCart({ items, ...calculateTotals(items) });
  }, []);

  const addToCart = useCallback((item: Omit<ICartItem, 'quantity'>, quantity = 1) => {
    setCart((prev) => {
      const existingIndex = prev.items.findIndex((i) => i.productId === item.productId);
      let newItems: ICartItem[];

      if (existingIndex >= 0) {
        newItems = [...prev.items];
        const newQuantity = Math.min(
          newItems[existingIndex].quantity + quantity,
          newItems[existingIndex].stock
        );
        newItems[existingIndex] = { ...newItems[existingIndex], quantity: newQuantity };
      } else {
        newItems = [...prev.items, { ...item, quantity: Math.min(quantity, item.stock) }];
      }

      saveCart(newItems);
      return { items: newItems, ...calculateTotals(newItems) };
    });
  }, [saveCart]);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => {
      const newItems = prev.items.filter((item) => item.productId !== productId);
      saveCart(newItems);
      return { items: newItems, ...calculateTotals(newItems) };
    });
  }, [saveCart]);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    setCart((prev) => {
      const newItems = prev.items.map((item) => {
        if (item.productId === productId) {
          const newQuantity = Math.max(1, Math.min(quantity, item.stock));
          return { ...item, quantity: newQuantity };
        }
        return item;
      });
      saveCart(newItems);
      return { items: newItems, ...calculateTotals(newItems) };
    });
  }, [saveCart]);

  const clearCart = useCallback(() => {
    localStorage.removeItem(CART_STORAGE_KEY);
    setCart({ items: [], subtotal: 0, tax: 0, shipping: 0, total: 0 });
  }, []);

  const getItemCount = useCallback(() => {
    return cart.items.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart.items]);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, getItemCount }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
