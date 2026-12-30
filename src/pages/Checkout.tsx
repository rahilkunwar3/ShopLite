import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";
import Container from "../components/layout/Container";
import FormField from "../components/common/FormField";
import OrderSummary from "../features/checkout/OrderSummary";

export default function Checkout() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { cart, clearCart } = useCart();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // ✅ GUARD 1: Must be logged in
  if (!user) {
    return (
      <div className="bg-gray-50 min-h-screen py-24 text-center">
        <Container>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Please sign in to continue
          </h2>
          <p className="text-gray-600 mb-6">
            You need an account to place a demo order.
          </p>
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-800 transition-colors"
          >
            Go to Login
          </button>
        </Container>
      </div>
    );
  }

  // ✅ GUARD 2: Must have items in cart
  if (cart.length === 0) {
    return (
      <div className="bg-gray-50 min-h-screen py-24 text-center">
        <Container>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Your cart is empty
          </h2>
          <button
            onClick={() => navigate("/")}
            className="text-blue-700 hover:underline font-medium"
          >
            Go back to the catalogue
          </button>
        </Container>
      </div>
    );
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
    if (errors[e.target.id]) {
      setErrors({ ...errors, [e.target.id]: "" });
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.address.trim()) newErrors.address = "Address is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const orderNumber =
      "SL-" +
      Math.floor(Math.random() * 1000000)
        .toString()
        .padStart(6, "0");

    clearCart();
    navigate("/order-success", { state: { orderNumber } });
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <Container>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-6">
              Customer Details
            </h2>
            <form onSubmit={handleSubmit} noValidate>
              <FormField
                id="name"
                label="Full Name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
              />
              <FormField
                id="email"
                label="Email Address"
                type="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
              />
              <FormField
                id="address"
                label="Delivery Address"
                placeholder="123 Main St, City, Country"
                value={formData.address}
                onChange={handleChange}
                error={errors.address}
              />
              <button
                type="submit"
                className="mt-4 w-full bg-blue-700 text-white py-3 rounded-lg font-medium hover:bg-blue-800 transition-colors"
              >
                Place Demo Order
              </button>
              <p className="text-xs text-center text-gray-500 mt-4">
                This is a simulated checkout. No real payment will be processed.
              </p>
            </form>
          </div>
          <div className="lg:col-span-1">
            <OrderSummary />
          </div>
        </div>
      </Container>
    </div>
  );
}
