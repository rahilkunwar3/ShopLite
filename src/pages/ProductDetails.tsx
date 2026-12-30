import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Container from "../components/layout/Container";
import { useProducts } from "../hooks/useProducts";
import { useCart } from "../hooks/useCart";
import QuantitySelector from "../components/common/QuantitySelector";
import { formatCurrency } from "../utils/formatCurrency";
import {
  LuArrowLeft,
  LuStar,
  LuTruck,
  LuShieldCheck,
  LuRotateCcw,
} from "react-icons/lu";

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const { products, loading, error } = useProducts();
  const { addToCart, openCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700"></div>
        <p className="mt-4 text-gray-600 font-medium">
          Loading product details...
        </p>
      </div>
    );
  }

  if (error) {
    return <div className="text-center py-32 text-red-500">{error}</div>;
  }

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="bg-gray-50 min-h-screen py-12">
        <Container>
          <div className="text-center py-24 bg-white rounded-2xl border border-gray-200 shadow-sm">
            <h1 className="text-2xl font-bold mb-4">Product not found</h1>
            <p className="text-gray-500 mb-8">
              The product you are looking for does not exist or has been
              removed.
            </p>
            <Link
              to="/"
              className="bg-blue-700 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-800 transition-colors"
            >
              Back to Catalogue
            </Link>
          </div>
        </Container>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    openCart();
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <Container>
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6 flex-wrap">
          <Link
            to="/"
            className="hover:text-gray-900 inline-flex items-center gap-1"
          >
            <LuArrowLeft size={14} />
            Catalogue
          </Link>
          <span className="text-gray-300">/</span>
          <span className="capitalize">{product.category}</span>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 font-medium line-clamp-1">
            {product.title}
          </span>
        </nav>

        <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-2">
          <div className="bg-gray-100/70 p-10 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-gray-200">
            <div className="w-full max-w-md aspect-square flex items-center justify-center">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-contain mix-blend-multiply hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          <div className="p-8 md:p-12 flex flex-col">
            <span className="inline-block w-fit text-xs font-semibold text-blue-700 uppercase tracking-wider bg-blue-50 px-3 py-1.5 rounded-full mb-4">
              {product.category}
            </span>

            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight mb-4">
              {product.title}
            </h1>

            {product.rating && (
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <LuStar
                      key={star}
                      size={18}
                      className={
                        star <= Math.round(product.rating!.rate)
                          ? "fill-amber-400 text-amber-400"
                          : "text-gray-300"
                      }
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {product.rating.rate.toFixed(1)}
                </span>
                <span className="text-sm text-gray-400">
                  ({product.rating.count} reviews)
                </span>
              </div>
            )}

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-extrabold text-gray-900">
                {formatCurrency(product.price)}
              </span>
              <span className="text-sm text-green-600 font-medium">
                In stock
              </span>
            </div>

            <div className="border-t border-gray-100 pt-6 mb-6">
              <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-2">
                Description
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 py-4 border-y border-gray-100 mb-6 text-center">
              <div className="flex flex-col items-center gap-1">
                <LuTruck className="text-blue-700" size={20} />
                <span className="text-xs text-gray-600">Free shipping</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <LuShieldCheck className="text-blue-700" size={20} />
                <span className="text-xs text-gray-600">Secure demo</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <LuRotateCcw className="text-blue-700" size={20} />
                <span className="text-xs text-gray-600">Easy returns</span>
              </div>
            </div>

            <div className="mt-auto space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">
                  Quantity
                </span>
                <QuantitySelector
                  quantity={quantity}
                  onChange={setQuantity}
                  min={1}
                />
              </div>

              <button
                onClick={handleAddToCart}
                className="w-full bg-blue-700 text-white py-3.5 rounded-xl font-semibold hover:bg-blue-800 transition-colors shadow-sm"
              >
                Add to Cart — {formatCurrency(product.price * quantity)}
              </button>

              <Link
                to="/"
                className="block w-full text-center py-2.5 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                Continue shopping
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
