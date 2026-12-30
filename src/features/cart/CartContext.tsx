import { useReducer, useEffect, useState} from "react";
import type {ReactNode} from "react";
import { type CartItem, type Product } from "../../types";
import { CartContext} from "./cartContextValue";

type CartAction = 
| {type:"ADD_ITEM"; product: Product; quantity: number}
| {type: "REMOVE_ITEM"; productId: number}
| {type: "UPDATE_QUANTITY"; productId: number; quantity: number}
| {type: "CLEAR_CART"};

function cartReducer(state: CartItem[], action: CartAction): CartItem[]{
    switch(action.type){
        case "ADD_ITEM": {
            const existingItem = state.find((item) => item.product.id === action.product.id);
            if (existingItem){
                return state.map((item) => 
                    item.product.id === action.product.id ? {...item, quantity: item.quantity + action.quantity}
                    : item
                )
            }
            return [...state, {product: action.product, quantity: action.quantity}];
        }
        case "REMOVE_ITEM":
            return state.filter((item) => item.product.id !== action.productId);

        case "UPDATE_QUANTITY":
            return state.map((item) => item.product.id === action.productId 
                ? {...item, quantity: action.quantity}: item);

        case "CLEAR_CART":
            return [];

        default:
            return state;
    }
}


export function CartProvider({children}: {children: ReactNode}){
    const [cart, dispatch ] = useReducer(cartReducer, [], () => {
        const saved = localStorage.getItem("shoplite_cart");
        return saved ? JSON.parse(saved) : [];
    });

    const [isCartOpen, setIsCartOpen] = useState(false);

    useEffect(() =>{
        localStorage.setItem("shoplite_cart", JSON.stringify(cart))
    },[cart]);

    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    const addToCart =(product: Product, quantity: number) =>{
        dispatch({type: "ADD_ITEM", product, quantity});
    }

    const removeFromCart = (productId: number) =>{
        dispatch({type: "REMOVE_ITEM", productId});
    }

    const updateQuantity = (productId: number, quantity: number) =>{
        dispatch({type: "UPDATE_QUANTITY", productId, quantity});
    }

    const clearCart = () =>{
        dispatch({type: "CLEAR_CART"});
    }

    const openCart = () => setIsCartOpen(true);
    const closeCart = () => setIsCartOpen(false);
 
    return (
        <CartContext.Provider value={{cart, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, isCartOpen, openCart, closeCart}}>
            {children}
        </CartContext.Provider>
    );
}

