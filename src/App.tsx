import {Routes, Route} from "react-router-dom";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Header from "./components/layout/Header";
import PageLayout from "./components/layout/PageLayout";
import ProductDetails from "./pages/ProductDetails";
import OrderSuccess from "./pages/OrderSuccess";
import NotFound from "./pages/NotFound";


export default function App(){
  return(
    <Routes>
      <Route element={<PageLayout/>}>
      <Route path="/" element={<Home />} />
        <Route path="/products/:id" element={<ProductDetails/>} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="*" element={<NotFound />} />
        </Route>
    </Routes>
  )
}