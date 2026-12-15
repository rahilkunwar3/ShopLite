import React from 'react'
import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import Container from '../components/layout/Container'
import { useProducts } from '../hooks/useProducts'
import { useCart } from '../hooks/useCart'
import QuantitySelector from '../components/common/QuantitySelector'
import { formatCurrency } from '../utils/formatCurrency'
import { LuArrowLeft } from 'react-icons/lu'

export default function ProductDetails() {
  const {id} = useParams<{id: string}>();
  const navigate = useNavigate();
  const { products, loading, error} = useProducts();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if(loading){
    return(
      <div className='flex flex-col items-center justify-center min-h-[60vh]'>
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading product details...</p>
      </div>
    )
  }

  if (error){
    return <div className='text-center py-32 text-red-500'>{error}</div>
  }

  const product = products.find((p) => p.id === Number(id));

  if(!product){
    return(
      <div className='bg-gray-50 min-h-screen py-12'>
        <Container>
          <div className='text-center py-24 bg-white rounded-2xl border border-gray-200 shadow-sm'>
            <h1 className='text-2xl font-bold mb-4'>Product not found</h1>
            <p className='text-gray-500 mb-8'>The product you are looking for does not exist or has been removed.</p>
            <Link to = "/" className='bg-blue-700 text-white px-6 py-3 rounded-lg font-medium
             hover:bg-blue-800 transition-colors'>
              Back to Catalogue
            </Link>
          </div>
        </Container>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    navigate("/cart");
  };


  return (
    <div className='bg-gray-50 min-h-screen py-12'>
        <Container>
            <Link to ="/" className='inline-flex items-center gap-2 text-sm 
            text-gray-500 hover:text-gray-900 mb-8 transition-colors'>
              <LuArrowLeft size={16} />
              Back to Catalogue
            </Link>

            <div className='bg-white rounded-2xl border 
            border-gray-200 overflow-hidden shadow-sm flex flex-col md:flex-row'>
              <div className='md:w-1/2 p-8 md:p-12 flex items-center justify-center bg-[#f3f4f6]'>
                <img src={product.image} alt={product.title} className='w-full max-w-md object-contain mix-blend-multiply aspect-square' />
              </div>
              <div className='md:w-1/2 p-8 md:p-12 flex flex-col justify-center'>
                <span className='text-sm font-semibold text-blue-700 uppercase tracking-wider mb-2'>
                  {product.category}
                </span>
                <h1 className='text-3xl font-bold text-gray-900 mb-4'>{product.title}</h1>
                <div className='text-2xl font-bold text-gray-900 mb-6'>
                  {formatCurrency(product.price)}
                </div>

                <p className='text-gray-600 mb-8 leading-relaxed'>
                  {product.description}
                </p>

                <div className="border-t border-gray-200 pt-8 mt-auto">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-sm font-medium text-gray-700">Quantity:</span>
                <QuantitySelector quantity={quantity} onChange={setQuantity} />
              </div>

                <button
                  onClick={handleAddToCart}
                  className="w-full bg-blue-700 text-white py-3 rounded-lg font-medium hover:bg-blue-800 transition-colors flex items-center justify-center gap-2"
                >
                  Add to Cart — {formatCurrency(product.price * quantity)}
                </button>
              </div>
              </div>
            </div>

            
        </Container>
    </div>
  )
}

