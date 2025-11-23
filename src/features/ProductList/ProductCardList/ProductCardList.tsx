import ProductCard from "../ProductCard/ProductCard";
import useFetchProducts from "./useFetchProducts";
import styles from "./ProductCardList.module.css";
import ProductFilters from "../ProductFilters/ProductFilters";

function ProductCardList() {
    const { products, isLoading, isError, error } = useFetchProducts();
    if (isLoading) {
        return <div>Loading products...</div>;
    }

    if (isError) {
        return <div>Error loading products: {error ?? "Unknown error"}</div>;
    }
    return (
        <>
            <ProductFilters />
            <div className={styles.productCardListContainer}>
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

            </div>
        </>
    );
}

export default ProductCardList;