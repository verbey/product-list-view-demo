import styles from "./ProductCard.module.css";
import type Product from "../../../types/Product";
import useHandleDelete from "./useHandleDelete.ts";

type ProductCardProps = Product;

function ProductCard(props: ProductCardProps) {
    const handleDelete = useHandleDelete(props.id);

    return <div className={styles.productCardContainer}>
        <img src={props.imageUrl} alt={props.name} width={props.size.width} height={props.size.height} className={styles.productImage} />
        <div className={styles.productDetails}>
            <h2 className={styles.productName}>{props.name}</h2>
            <p>Count: {props.count}</p>
            <p>Size: {props.size.width} x {props.size.height}</p>
            <p>Weight: {props.weight}</p>
            <button className={styles.deleteButton} onClick={handleDelete}>Delete</button>
        </div>
    </div>;
}

export default ProductCard;