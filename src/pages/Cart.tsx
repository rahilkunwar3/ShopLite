import { Link } from "react-router-dom"
import Container from "../components/layout/Container"
import { useCart } from "../hooks/useCart"
import CartItem from "../features/cart/CartItem"
import CartSummary from "../features/cart/CartSummary"
import { LuArrowLeft, LuShoppingBag } from "react-icons/lu"

export default function Cart(){
  const { cart } = useCart();

  if (cart.length === 0){
    return(
      <div className="bg-gray-50 min-h-screen py-12">
          <Container>
            <div className="bg-white rounded-2xl border border-gray-200 
            p-12 text-center max-w-2xl mx-auto">
              <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <LuShoppingBag size={32} className="text-gray-400"/> 
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
              <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
            </div>
            <Link to="/" className="inline-flex items-center gap-2 bg-blue-700 text-white 
            px-6 py-3 rounded-lg font-medium hover:bg-blue-800 transition-colors">
              <LuArrowLeft size={18}/>
              Start Shopping
            </Link>
          </Container>
      </div>
    )
  }
  return (
    <div className="bg-gray-50 min-h-screen py-12">
        <Container>
            <h1 className="text-3xl font-blod text-gray-900 mb-8">Shopping Cart</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm h-max">
                {cart.map((item) => (
                  <CartItem key={item.product.id} item={item}/>
                ))}
              </div>

              <div className="lg:col-span-1">
                <CartSummary/>
              </div>
            </div>
        </Container>
    </div>
  )
}
