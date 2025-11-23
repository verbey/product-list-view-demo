import styles from './ProductForm.module.css';
import type Product from '../../types/Product';

type ProductFormProps = {
    initialProduct?: Product;
    onClose?: () => void;
    onConfirm?: () => void;
};

function ProductForm(props: ProductFormProps) {
    return (
        <div className={styles.wrapper}>
            <div className={styles.overlay} />

            <div className={styles.modal} role="dialog" aria-modal="true" aria-label="Product form">
                <header className={styles.header}>
                    <h2 className={styles.title}>Product</h2>
                </header>

                <div className={styles.body}>
                    <form className={styles.form}>
                        <div className={styles.row}>
                            <label className={styles.label} htmlFor="product-id">ID</label>
                            <input className={styles.input} id="product-id" name="id" type="number" defaultValue={props.initialProduct ? props.initialProduct.id : ''} />
                        </div>

                        <div className={styles.row}>
                            <label className={styles.label} htmlFor="product-image">Image URL</label>
                            <input className={styles.input} id="product-image" name="imageUrl" type="text" defaultValue={props.initialProduct ? props.initialProduct.imageUrl : ''} />
                        </div>

                        <div className={styles.row}>
                            <label className={styles.label} htmlFor="product-name">Name</label>
                            <input className={styles.input} id="product-name" name="name" type="text" defaultValue={props.initialProduct ? props.initialProduct.name : ''} />
                        </div>

                        <div className={styles.row}>
                            <label className={styles.label} htmlFor="product-count">Count</label>
                            <input className={styles.input} id="product-count" name="count" type="number" defaultValue={props.initialProduct ? props.initialProduct.count : ''} />
                        </div>

                        <fieldset className={styles.fieldset}>
                            <legend className={styles.legend}>Size</legend>
                            <div className={styles.sizeRow}>
                                <div className={styles.sizeItem}>
                                    <label className={styles.label} htmlFor="size-width">Width</label>
                                    <input className={styles.input} id="size-width" name="size.width" type="number" defaultValue={props.initialProduct ? props.initialProduct.size.width : ''} />
                                </div>
                                <div className={styles.sizeItem}>
                                    <label className={styles.label} htmlFor="size-height">Height</label>
                                    <input className={styles.input} id="size-height" name="size.height" type="number" defaultValue={props.initialProduct ? props.initialProduct.size.height : ''} />
                                </div>
                            </div>
                        </fieldset>

                        <div className={styles.row}>
                            <label className={styles.label} htmlFor="product-weight">Weight</label>
                            <input className={styles.input} id="product-weight" name="weight" type="text" defaultValue={props.initialProduct?.weight ?? ''} />
                        </div>
                    </form>
                </div>

                <footer className={styles.footer}>
                    <div className={styles.controls}>
                        <button type="button" className={`${styles.button} ${styles.cancel}`} onClick={props.onClose}>Cancel</button>
                        <button type="button" className={`${styles.button} ${styles.confirm}`} onClick={props.onConfirm}>Confirm</button>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default ProductForm;
