import { Link } from "react-router-dom";
import { useCart } from "../../hooks/useCart";
import { formatCurrency } from "../../utils/formatCurrency";

export default function CartSummary(){
    const { cart, cartCount} = useCart();

    const subtotal = cart.reduce(
        (total, item) => total + item.product.price * item.quantity, 0
    );

    return(
        <div className="bg-white rounded-2xl border gray-200 p-6 shadow-sm sticky top-24">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h2>
            <div className="space-y-4 text-sm text-gray-600 mb-6">
                <div className="flex justify-between">
                    <span>Subtotal ({cartCount})</span>
                    <span className="font-medium text-gray-900">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="font-medium text-green-600">Free</span>
                </div>
            </div>

            <div className="border-t border-gray-200 pt-4 mb-6 flex justify-between items-center">
                <span className="text-base font-bold text-gray-900">Total</span>
                <span className="text-xl font-bold text-gray-900">{formatCurrency(subtotal)}</span>
            </div>
            <Link to="/checkout"
             className="block w-full text-center bg-blue-700 text-white py-3 rounded-lg 
             font-medium hover:bg-blue-800 transition-colors">
            Proceed to Checkout
            </Link>
        </div>
    )
}