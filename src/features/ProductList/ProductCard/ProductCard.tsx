import { Link } from "react-router";
import styles from "./ProductCard.module.css";
import type Product from "../../../types/Product";
import useHandleDelete from "./useHandleDelete";
import ConfirmDeletionModal from "./ConfirmDeletionModal";

type ProductCardProps = Product;

function ProductCard(props: ProductCardProps) {
    const { handleDelete, showConfirm, setShowConfirm } = useHandleDelete(props.id);

    return (
        <>
            <div className={styles.productCardContainer}>
                <img src={props.imageUrl} alt={props.name} width={props.size.width} height={props.size.height} className={styles.productImage} />
                <div className={styles.productDetails}>
                    <h2 className={styles.productName}>{props.name}</h2>
                    <p>Count: {props.count}</p>
                    <p>Size: {props.size.width} x {props.size.height}</p>
                    <p>Weight: {props.weight}</p>
                    <Link to={`/products/${String(props.id)}`} className={styles.detailLink}>View details</Link>
                </div>
                <button className={styles.deleteButton} onClick={() => { setShowConfirm(true) }}>Delete</button>
            </div>
            <ConfirmDeletionModal visible={showConfirm} onCancel={() => { setShowConfirm(false) }} onConfirm={() => { handleDelete(); setShowConfirm(false); }} />
        </>
    );
}

export default ProductCard;