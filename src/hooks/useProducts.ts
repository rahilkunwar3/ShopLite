import { useState, useEffect } from "react";
import { type Product } from "../types";
import { fetchProducts } from "../features/products/productApi";

export function useProducts(){
    const[products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] =  useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() =>{
        async function loadData() {
            try{
                setLoading(true);
                setError(null);
                const data = await fetchProducts();
                setProducts(data);
            } catch (err){
                setError("Could not load products. Please try again later");
            } finally {
                setLoading(false);
            }
        }
        loadData();
    },[])
    return {products, loading, error}
}