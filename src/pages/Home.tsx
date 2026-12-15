import React, { useMemo, useState } from 'react'
import Container from '../components/layout/Container'
import SearchBar from '../features/SearchBar'
import CategoryFilter from '../features/CategoryFilter'
import SortSelect, {type SortOption} from '../features/SortSelect'
import ProductGrid from "../features/products/ProductGrid";
import { useProducts } from '../hooks/useProducts'

const  CATEGORIES = ["All items","Men's Clothing", "Women's Clothing", "Jewelery", "Electronics"]

const Home = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All items");
    const [sortOption, setSortOption] = useState<SortOption>("featured");

    const { products, loading, error} = useProducts();

    const filteredProducts = useMemo(() =>{
        let result = products;

        if (searchTerm){
            result = result.filter((p) => 
                p.title.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (selectedCategory !== "All items"){
            result = result.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase());
        }

        if (sortOption === "price-asc"){
            result = [...result].sort((a,b) => a.price - b.price);
        } else if (sortOption === "price-desc"){
            result = [...result].sort((a,b) => b.price - a.price);
        } else if (sortOption === "title-asc"){
            result = [...result].sort((a,b) => a.title.localeCompare(b.title));
        }

        return result;
    },[products, searchTerm, selectedCategory, sortOption])


  return (
    <div className='bg-gray-50 min-h-screen pb-12'>
        <div className='pt-12 pb-6'>
            <Container>
                <h1 className="text-3xl font-bold font-sans sm:text-[32px] tracking-tight text-gray-900 mb-1.5">Everyday goods and deskware</h1>
                <p className="text-gray-600 text-[15px] sm:text-base">Practical carry, stoneware, and stationery built for daily work and home.</p>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4 border-b border-gray-200">
                    <SearchBar value={searchTerm} onChange={setSearchTerm}/>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-6">
                    <CategoryFilter categories={CATEGORIES} 
                    selectedCategory={selectedCategory} 
                    onSelectCategory={setSelectedCategory} />
                    <div className="hidden sm:block h-6 w-px bg-gray-300" />
                        <SortSelect value={sortOption} onChange={setSortOption}/>                
                </div>
                </div>
                
                <div className="mt-8">
                    {loading && (
                        <div className="flex flex-col justify-center items-center h-[40vh]">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700 mx-auto"></div>
                            <p className="mt-4 text-gray-600">Loading products...</p>
                        </div>
                    )}
                    {error && (
                        <div className='text-center py-20 text-red-500 bg-red-50 rounded-lg'>
                            {error}
                        </div>
                    )}

                    {!loading && !error &&(
                        <>
                            <div>
                                Showing {filteredProducts.length} products
                            </div>
                            <ProductGrid products={filteredProducts}/>
                        </>
                    )}
            </div>
            </Container>
        </div>
    </div>
  )
}

export default Home
