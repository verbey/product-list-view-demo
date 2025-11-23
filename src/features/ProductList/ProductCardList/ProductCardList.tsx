import ProductCard from "../ProductCard/ProductCard";
import useFetchProducts from "./useFetchProducts";
import styles from "./ProductCardList.module.css";

function ProductCardList() {
    const { products, isLoading } = useFetchProducts();
    if (isLoading) {
        return <div>Loading products...</div>;
    }
    if (!products || products.length === 0) {
        return <div>No products available.</div>;
    }
    return <div className={styles.productCardListContainer}>
        {products.map((product) => (
            <ProductCard
                key={product.id}
                id={product.id}
                imageUrl={product.imageUrl}
                name={product.name}
                count={product.count}
                size={product.size}
                weight={product.weight}
            />
        ))}

    </div>;
}

export default ProductCardList;