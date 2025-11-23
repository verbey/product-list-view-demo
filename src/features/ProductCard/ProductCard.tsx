import styles from "./ProductCard.module.css";

type ProductCardProps = {
    id: number;
    imageUrl: string;
    name: string;
    count: number;
    size: {
        width: number;
        height: number;
    };
    weight: string;
}

function ProductCard(props: ProductCardProps) {
    return <div className={styles.productCardContainer}>
        <img src={props.imageUrl} alt={props.name} width={props.size.width} height={props.size.height} className={styles.productImage} />
        <div className={styles.productDetails}>
            <h2 className={styles.productName}>{props.name}</h2>
            <p>Count: {props.count}</p>
            <p>Size: {props.size.width} x {props.size.height}</p>
            <p>Weight: {props.weight}</p>
            <button>Delete</button>
        </div>
    </div>;
}

export default ProductCard;