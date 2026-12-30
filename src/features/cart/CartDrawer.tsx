import { LuShoppingBag, LuX } from "react-icons/lu";
import { useCart } from "../../hooks/useCart";
import CartItem from "./CartItem";
import { Link } from "react-router-dom";
import { formatCurrency } from "../../utils/formatCurrency";

export default function CartDrawer(){
    const {cart, cartCount, isCartOpen, closeCart, updateQuantity, removeFromCart} = useCart();

    const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

    if (!isCartOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            <div className="absolute inset-0 bg-black/40" onClick={closeCart} aria-hidden="true"/>
            <aside className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
                <div className="flex items-center justify-between p-4 border-b border-gray-200">
                    <h2 className="text-lg font-bold text-gray-900">
                        Your Cart ({cartCount})
                    </h2>
                    <button onClick={closeCart} className="p-2 text-gray-500 hover:text-gray-900" aria-label="Close cart">
                        <LuX size={20}/>
                    </button>
                </div>

                <div className="grow overflow-y-auto p-4">
                    {cart.length === 0 ? (
                        <div className="text-center py-16">
                            <LuShoppingBag size={40} className="mx-auto text-gray-300 mb-4" />
                            <p className="text-gray-500">Your cart is empty.</p>
                        </div>
                    ):(
                        cart.map((item) => (
                            <CartItem 
                            key={item.product.id} item={item} onQuantityChange={(qty) => updateQuantity(item.product.id, qty)}
                            onRemove={() => removeFromCart(item.product.id)}/>
                        ))
                    )}
                </div>
                        {cart.length > 0 && (
          <div className="border-t border-gray-200 p-4 space-y-4">
            <div className="flex justify-between font-bold text-gray-900">
              <span>Demo Total</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <Link
              to="/checkout"
              onClick={closeCart}
              className="block w-full text-center bg-blue-700 text-white py-3 rounded-lg font-medium hover:bg-blue-800"
            >
              Checkout
            </Link>
          </div>
        )}
            </aside>
        </div>
    )
}