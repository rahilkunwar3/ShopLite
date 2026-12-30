import {createContext} from "react";
import { type CartItem, type Product } from "../../types";

export interface CartContextType{
    cart: CartItem[];
    addToCart: (product: Product, quantity: number) => void;
    removeFromCart: (productID: number) => void;
    updateQuantity: (productId: number, quantity: number) => void;
    clearCart: () => void;
    cartCount: number;
    isCartOpen: boolean;
    openCart: () => void;
    closeCart: () => void;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);
