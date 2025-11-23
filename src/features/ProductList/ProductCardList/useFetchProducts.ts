import type ProductCardProps from "../types/ProductCardProps";
import { useEffect, useState } from "react";

function useFetchProducts() {
    const [products, setProducts] = useState<ProductCardProps[] | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        fetch("http://localhost:3000/products")
            .then((response) => response.json())
            .then((data: ProductCardProps[] | null) => {
                setProducts(data);
                setIsLoading(false);
            })
            .catch((error: unknown) => {
                console.error("Error fetching products:", error)
                setIsLoading(false);
            });
    }, []);

    return { products, isLoading };
}

export default useFetchProducts;