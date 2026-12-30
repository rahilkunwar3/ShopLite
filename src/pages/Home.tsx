import { useMemo, useState } from "react";
import Container from "../components/layout/Container";
import SearchBar from "../features/SearchBar";
import CategoryFilter from "../features/CategoryFilter";
import SortSelect, { type SortOption } from "../features/SortSelect";
import ProductGrid from "../features/products/ProductGrid";
import { useProducts } from "../hooks/useProducts";

const CATEGORIES = [
  "All items",
  "Men's Clothing",
  "Women's Clothing",
  "Jewelery",
  "Electronics",
];

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All items");
  const [sortOption, setSortOption] = useState<SortOption>("featured");

  const { products, loading, error } = useProducts();

  const filteredProducts = useMemo(() => {
    let result = products;

    if (searchTerm) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    if (selectedCategory !== "All items") {
      result = result.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase(),
      );
    }

    if (sortOption === "price-asc") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortOption === "price-desc") {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortOption === "title-asc") {
      result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [products, searchTerm, selectedCategory, sortOption]);

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 text-white">
        <Container>
          <div className="py-16 md:py-24 max-w-3xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full mb-4">
              ShopLite • New Season
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-4">
              Best goods, jewellery, and everyday essentials
            </h1>
            <p className="text-blue-100 text-lg mb-8 max-w-xl">
              Discover curated fashion, fine jewellery, electronics, and
              deskware — all in one simple storefront.
            </p>
            <a
              href="#catalogue"
              className="inline-block bg-white text-blue-700 font-semibold px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Shop the collection
            </a>
          </div>
        </Container>
      </section>

      <div id="catalogue" className="pt-10 pb-6">
        <Container>
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 mb-1">
              Explore the catalogue
            </h2>
            <p className="text-gray-600 text-[15px] sm:text-base">
              Search, filter by category, and sort to find exactly what you
              need.
            </p>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4 border-y border-gray-200">
            <SearchBar value={searchTerm} onChange={setSearchTerm} />
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-6">
              <CategoryFilter
                categories={CATEGORIES}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
              <div className="hidden sm:block h-6 w-px bg-gray-300" />
              <SortSelect value={sortOption} onChange={setSortOption} />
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
              <div className="text-center py-20 text-red-500 bg-red-50 rounded-lg">
                {error}
              </div>
            )}

            {!loading && !error && (
              <>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-gray-600">
                    Showing{" "}
                    <span className="font-semibold text-gray-900">
                      {filteredProducts.length}
                    </span>{" "}
                    {filteredProducts.length === 1 ? "product" : "products"}
                  </p>
                </div>
                <ProductGrid products={filteredProducts} />
              </>
            )}
          </div>
        </Container>
      </div>
    </div>
  );
};

export default Home;
