import { Link } from "react-router";
import Container from "../components/layout/Container";

export default function NotFound(){
  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center">
      <Container>
      <div className="text-center py-20">
      <h1 className="text-6xl font-extrabold text-gray-900 mb-4">404</h1>
      <p className="text-xl text-gray-600 mb-8">Oops! The page you're looking for doesn't exist</p>
      <Link to="/" className="bg-blue-700 text-white px-6 py-3 rounded-lg 
      font-medium hover:bg-blue-800 transition-colors">
        Back to ShopLite
      </Link>
      </div>
      </Container>
    </div>
  )
}
