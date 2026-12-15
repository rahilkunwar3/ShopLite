import { Link, NavLink } from "react-router-dom"
import Container from "./Container";
import {LuStore, LuShoppingBag} from "react-icons/lu"
import { useCart } from "../../hooks/useCart";
export default function Header(){
    const { cartCount } = useCart();

    const navLinkClass = ({isActive}: {isActive: boolean}) => `text-sm font-medium transition-colors h-16 flex items-center border-b-2 ${isActive ? "text-blue-700 border-blue-700":"text-gray-600 border-transparent hover:text-gray-900"}`;

    return(
            <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
                <Container>
                    <div className="flex items-center justify-between h-16">
                        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                            <div className="bg-blue-700 text-white p-1.5 rounded-md flex items-center justify-center">
                                <LuStore size={20} strokeWidth={2.5}/>
                            </div>

                            <span className="text-xl font-bold text-gray-900 tracking-tight">
                                ShopLite
                            </span>

                        </Link>

                        <nav className="hidden md:flex items-center gap-8">
                            <NavLink to="/" className={navLinkClass}>
                                Catalogue
                            </NavLink>
                            <NavLink to="/cart" className={navLinkClass}>
                                Cart
                            </NavLink>
                            <NavLink to="/checkout" className={navLinkClass}>
                                Checkout
                            </NavLink>
                        </nav>
                        
                        <Link to="/cart" className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
                            <LuShoppingBag size={18} className="text-gray-600"/>
                            <span className="text-sm font-medium text-gray-700">Cart</span>
                            <span className="bg-blue-700 text-white text-xs font-bold px-2 py-0.5 rounded-full flex items-center justify-center ">{cartCount}</span>
                        </Link>
                    </div>
                </Container>
            </header>
    )
}