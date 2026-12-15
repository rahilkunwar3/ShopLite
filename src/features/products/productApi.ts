import { type Product } from "../../types";

export async function fetchProducts(): Promise<Product[]> {
    const response = await fetch("https://fakestoreapi.com/products");

    if(!response.ok){
        throw new Error("Failed to fetch products");
    }

    const data = await response.json();

    return data.map((item: {
        id: number;
        title: string;
        price: number;
        description: string;
        category: string;
        image: string;
    }) =>({
        id: item.id,
        title: item.title.slice(0,25) + (item.title.length > 25 ? "...":""),
        price: item.price,
        description: item.description,
        category: item.category,
        image: item.image
    }))
    
}