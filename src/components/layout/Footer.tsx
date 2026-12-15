import React from 'react'
import Container from './Container';
import { Link } from 'react-router-dom';
import { LuGithub, LuLinkedin, LuTwitter } from 'react-icons/lu'

const Footer = () => {
    const currentYear = new Date().getFullYear();
  return (
    <footer className='bg-white border-t border-gray-200 mt-auto'>
        <Container>
            <div className='flex flex-col md:flex-row items-center justify-between py-8 gap-4'>
                <div className='text-sm text-gray-500'>
                    <span>&copy; {currentYear} ShopLite. All rights reserved.</span>
                </div>

                <nav className='flex gap-4'>
                    <Link to="/" className="hover:text-blue-700 transition-colors">
                    Catalogue
                    </Link>

                    <Link to="/cart" className="hover:text-blue-700 transition-colors">
                    Cart
                    </Link>

                    <Link to="/checkout" className="hover:text-blue-700 transition-colors">
                    Checkout
                    </Link>
                </nav>

                <div className='flex items-center gap-6'>
                    <span>
                        Built for Shopping
                    </span>
                    <div className='flex items-center gap-4'>
                        <a
                        href="https://github.com"
                        target="_blank"
                        rel="noreferrer"
                        className="text-gray-400 hover:text-gray-900 transition-colors"
                        aria-label="GitHub"
                        >
                        <LuGithub size={20} />
                        </a>
                        <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noreferrer"
                        className="text-gray-400 hover:text-blue-700 transition-colors"
                        aria-label="LinkedIn"
                        >
                        <LuLinkedin size={20} />
                        </a>
                    </div>
                </div>
            </div>
        </Container>
    </footer>
  )
}

export default Footer
