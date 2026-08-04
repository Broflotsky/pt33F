"use client";
/* eslint-disable react-hooks/set-state-in-effect */
import { IProduct } from "@/interfaces/product.interface";
import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

interface CartContextProps {
  cartItems: IProduct[];
  addToCart: (product: IProduct) => void;
  removeToCart: (productId: number) => void;
  getIdItems: () => number[];
  clearCart: () => void;
  isReady: boolean;
}

const CartContext = createContext<CartContextProps>({
  cartItems: [],
  addToCart: () => {},
  removeToCart: () => {},
  getIdItems: () => [],
  clearCart: () => {},
  isReady: false,
});

interface CartProviderProps {
  children: React.ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [cartItems, setCartItems] = useState<IProduct[]>([]);
  const [isReady, setIsReady] = useState<boolean>(false);
  const { dataUser } = useAuth();

  useEffect(() => {
    try {
      const stored = localStorage.getItem("cart");
      if (stored) setCartItems(JSON.parse(stored) as IProduct[]);
    } catch {
      localStorage.removeItem("cart");
    } finally {
      setIsReady(true);
    }
  }, []);

  useEffect(() => {
    if (!isReady) return;
    if (cartItems.length > 0) {
      localStorage.setItem("cart", JSON.stringify(cartItems));
    } else {
      localStorage.removeItem("cart");
    }
  }, [cartItems, isReady]);

  const addToCart = (product: IProduct) => {
    if (!dataUser) {
      alert("Epa no te me pases de lanza, inicia sesion.");
      return;
    }
    const productDuplicated = cartItems.some((item) => item.id === product.id);
    if (productDuplicated) {
      alert("Epa no te me pases de lanza,ya tienes este iten en tu carro.");
      return;
    }
    setCartItems([...cartItems, product]);
  };

  const removeToCart = (productId: number) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId),
    );
  };

  const getIdItems = () => {
    return cartItems.map((item) => item.id);
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        clearCart,
        getIdItems,
        removeToCart,
        isReady,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
