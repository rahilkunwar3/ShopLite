import { Link, useLocation } from "react-router-dom";
import Container from "../components/layout/Container";
import { LuCheck } from "react-icons/lu";

export default function OrderSuccess() {
  const location = useLocation();
  const orderNumber = location.state?.orderNumber || "SL-000000";

  return (
    <div className="bg-gray-50 min-h-screen py-24">
      <Container>
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center max-w-2xl mx-auto shadow-sm">
          
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <LuCheck size={40} className="text-green-600" />
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Order Confirmed!
          </h1>
          <p className="text-gray-600 mb-8">
            Thank you for your purchase. Your demo order has been placed successfully.
          </p>

          <div className="bg-gray-50 rounded-xl p-6 mb-8 inline-block">
            <span className="text-sm text-gray-500 block mb-1">
              Demo Order Number
            </span>
            <span className="text-2xl font-mono font-bold text-gray-900">
              {orderNumber}
            </span>
          </div>

          <div>
            <Link
              to="/"
              className="inline-block bg-blue-700 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-800 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>

        </div>
      </Container>
    </div>
  );
}