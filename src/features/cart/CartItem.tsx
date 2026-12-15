import { Link } from "react-router-dom";
import { type CartItem as CartItemType } from "../../types";
import { useCart } from "../../hooks/useCart";
import { formatCurrency } from "../../utils/formatCurrency";
import QuantitySelector from "../../components/common/QuantitySelector";
import { LuTrash2 } from "react-icons/lu";

interface CartItemProps {
    item: CartItemType;
}

export default function CartItem({item}: CartItemProps){
    const { updateQuantity, removeFromCart} = useCart();

    return(
        <div className="flex flex-col sm:flex-row items-center gap-4 py-6 border-b border-gray-200">
            <div className="w-24 h-24 bg-[#f3f4f6] rounded-lg shrink-0 flex items-center justify-center p-2">
                <img src={item.product.image} alt={item.product.title} 
                className="object-contain w-full mix-blend-multiply"/>
            </div>

            <div className="grow flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
                <div className="flex flex-col">
                    <Link to={`/products/${item.product.id}`} className="font-bold text-gray-900 hover:text-blue-700 transition-colors line-clamp-1">
                        {item.product.title}
                    </Link>
                    <span className="text-sm text-gray-500">{item.product.category}</span>
                    <span className="text-sm font-medium text-gray-900 mt-1">
                        {formatCurrency(item.product.price)} each
                    </span>
                </div>

                <div className="flex items-center gap-6">
                    <QuantitySelector quantity={item.quantity} onChange={(newQty) => updateQuantity(item.product.id, newQty)}
                        min={1}/>

                    <div className="font-bold text-gray-900 w-20 text-right">
                        {formatCurrency(item.product.price * item.quantity)}
                    </div>

                    <button onClick={() => removeFromCart(item.product.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors p-2">
                        <LuTrash2 size={20}/>
                    </button>
                </div>
            </div>
        </div>
    )
}