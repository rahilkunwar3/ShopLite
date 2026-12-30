import {Outlet} from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import CartDrawer from "../../features/cart/CartDrawer";


export default function PageLayout(){
    return(
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Header/>
            <main className="grow">
                <Outlet/>
            </main>
            <Footer/>
            <CartDrawer/>
        </div>
    )
}