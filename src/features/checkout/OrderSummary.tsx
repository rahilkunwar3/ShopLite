import { useCart } from "../../hooks/useCart";
import { formatCurrency } from "../../utils/formatCurrency";

export default function OrderSummary() {
  const { cart, cartCount } = useCart();
  
  const subtotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm sticky top-24">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>
      
      <div className="max-h-60 overflow-y-auto mb-4 pr-2 custom-scrollbar">
        {cart.map((item) => (
          <div key={item.product.id} className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0">
            <img
              src={item.product.image}
              alt={item.product.title}
              className="w-12 h-12 object-contain mix-blend-multiply"
            />
            <div className="grow">
              <p className="text-sm font-medium text-gray-900 line-clamp-1">{item.product.title}</p>
              <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
            </div>
            <span className="text-sm font-medium text-gray-900">
              {formatCurrency(item.product.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-200 pt-4 space-y-2 text-sm text-gray-600">
        <div className="flex justify-between">
          <span>Subtotal ({cartCount} items)</span>
          <span className="font-medium text-gray-900">{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping</span>
          <span className="font-medium text-green-600">Free</span>
        </div>
      </div>

      <div className="border-t border-gray-200 pt-4 mt-4 flex justify-between items-center">
        <span className="text-base font-bold text-gray-900">Total</span>
        <span className="text-xl font-bold text-gray-900">{formatCurrency(subtotal)}</span>
      </div>
    </div>
  );
}