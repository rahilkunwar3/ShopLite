import { Link } from "react-router-dom";
import { type Product } from "../../types";
import { formatCurrency } from "../../utils/formatCurrency";
import { useCart } from "../../hooks/useCart";
import { motion } from "framer-motion";


interface ProductCardProps{
    product: Product;
}

export default function ProductCard({product}: ProductCardProps){
    const { addToCart } = useCart();

    return(
        <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        layout
        exit={{opacity:0, scale: 0.9}}
        transition={{duration:0.3, ease: "easeInOut"}}
        className="group bg-white rounded-2xl border border-gray-200 overflow-hidden 
        hover:shadow-lg transition-all duration-200 flex flex-col p-4">
            <div className="relative aspect-square bg-[#f3f4f6] rounded-xl overflow-hidden mb-4
            flex items-center justify-center p-6">
                <img 
                src={product.image} 
                alt={product.title} 
                className="object-contain w-full h-full mix-blend-multiply flex items-center justify-center p-6"/>
            </div>

            <div className="flex flex-col grow">
                <div className="flex justify-between items-center text-sm text-gray-500 mb-1">
                    <span>{product.category}</span>
                    <span className="font-semibold text-gray-900">{formatCurrency(product.price)}</span>
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-4 line-clamp-2">
                    {product.title}
                </h3>
                <div className="mt-auto flex items-center gap-2">
                    <button onClick={() => addToCart(product, 1)} className="grow bg-blue-700 text-white py-2.5 rounded-lg text-sm font-medium 
                    hover:bg-blue-800 transition-colors cursor-pointer">
                    Add to Cart
                    </button>
                    <Link to={`/products/${product.id}`}
                    className="shrink-0 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                        Details
                    </Link>
                </div>
            </div>
        </motion.div>
    )
}