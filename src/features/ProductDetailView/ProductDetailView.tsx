import { useEffect } from "react";
import { useParams, Link } from "react-router";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { productsSelectors } from "../products/productsSelectors";
import { fetchProductById } from "../products/productsThunks";
import type Product from "../../types/Product";
import styles from "./ProductDetailView.module.css";
function ProductDetailView() {
    const params = useParams() as { "*"?: string };
    const wildcard = params["*"];
    const id = wildcard ? Number(wildcard) : NaN;
    const dispatch = useAppDispatch();

    useEffect(() => {
        if (!Number.isNaN(id)) {
            void dispatch(fetchProductById(id));
        }
    }, [dispatch, id]);

    const product: Product | undefined = useAppSelector((state) =>
        Number.isNaN(id) ? undefined : productsSelectors.selectById(state, id)
    );
    if (!product) {
        return (
            <div className={styles.notFound}>
                <p>Product not found in the current list.</p>
                <Link to="/" className={styles.backLink}>
                    Back to product list
                </Link>
            </div>
        );
    }

    return (
        <div className={styles.productDetailViewContainer}>
            <header className={styles.productHeader}>
                <h1 className={styles.productName}>{product.name}</h1>
                <Link to="/" className={styles.backLink}>
                    Back to product list
                </Link>
            </header>

            <section className={styles.productImageWrapper}>
                <img
                    src={product.imageUrl}
                    alt={product.name}
                    className={styles.productImage}
                />
            </section>

            <section className={styles.productMeta}>
                <p className={styles.productCount}>Count: {product.count}</p>
                <p className={styles.productSize}>
                    Size: {product.size.width} x {product.size.height}
                </p>
                <p className={styles.productWeight}>Weight: {product.weight}</p>
            </section>
        </div>
    );
}

export default ProductDetailView;