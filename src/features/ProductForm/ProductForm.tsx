import { useState } from 'react';
import useValidateProductForm from './useValidateProductForm';
import styles from './ProductForm.module.css';
import type Product from '../../types/Product';

type ProductFormProps = {
    initialProduct?: Product;
    onClose?: () => void;
    onConfirm?: (product: Product) => void;
};

function ProductForm(props: ProductFormProps) {
    const [form, setForm] = useState({
        id: props.initialProduct ? String(props.initialProduct.id) : '',
        imageUrl: props.initialProduct ? props.initialProduct.imageUrl : '',
        name: props.initialProduct ? props.initialProduct.name : '',
        count: props.initialProduct ? String(props.initialProduct.count) : '',
        sizeWidth: props.initialProduct ? String(props.initialProduct.size.width) : '',
        sizeHeight: props.initialProduct ? String(props.initialProduct.size.height) : '',
        weight: props.initialProduct ? props.initialProduct.weight : '',
    });

    const { errors, validate } = useValidateProductForm(form);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleConfirm = () => {
        if (!validate()) return;

        const product: Product = {
            id: Number(form.id),
            imageUrl: form.imageUrl.trim(),
            name: form.name.trim(),
            count: Number(form.count),
            size: {
                width: Number(form.sizeWidth),
                height: Number(form.sizeHeight),
            },
            weight: form.weight.trim(),
        };

        props.onConfirm?.(product);
    };

    return (
        <div className={styles.wrapper}>
            <div className={styles.overlay} />

            <div className={styles.modal} role="dialog" aria-modal="true" aria-label="Product form">
                <header className={styles.header}>
                    <h2 className={styles.title}>Product</h2>
                </header>

                <div className={styles.body}>
                    <form
                        className={styles.form}
                        onSubmit={(e) => {
                            e.preventDefault();
                            handleConfirm();
                        }}
                    >
                        <div className={styles.row}>
                            <label className={styles.label} htmlFor="product-id">ID</label>
                            <input
                                className={styles.input}
                                id="product-id"
                                name="id"
                                type="number"
                                value={form.id}
                                onChange={handleChange}
                            />
                            {errors.id && <div style={{ color: 'red', fontSize: '0.85rem' }}>{errors.id}</div>}
                        </div>

                        <div className={styles.row}>
                            <label className={styles.label} htmlFor="product-image">Image URL</label>
                            <input
                                className={styles.input}
                                id="product-image"
                                name="imageUrl"
                                type="text"
                                value={form.imageUrl}
                                onChange={handleChange}
                            />
                            {errors.imageUrl && <div style={{ color: 'red', fontSize: '0.85rem' }}>{errors.imageUrl}</div>}
                        </div>

                        <div className={styles.row}>
                            <label className={styles.label} htmlFor="product-name">Name</label>
                            <input
                                className={styles.input}
                                id="product-name"
                                name="name"
                                type="text"
                                value={form.name}
                                onChange={handleChange}
                            />
                            {errors.name && <div style={{ color: 'red', fontSize: '0.85rem' }}>{errors.name}</div>}
                        </div>

                        <div className={styles.row}>
                            <label className={styles.label} htmlFor="product-count">Count</label>
                            <input
                                className={styles.input}
                                id="product-count"
                                name="count"
                                type="number"
                                value={form.count}
                                onChange={handleChange}
                            />
                            {errors.count && <div style={{ color: 'red', fontSize: '0.85rem' }}>{errors.count}</div>}
                        </div>

                        <fieldset className={styles.fieldset}>
                            <legend className={styles.legend}>Size</legend>
                            <div className={styles.sizeRow}>
                                <div className={styles.sizeItem}>
                                    <label className={styles.label} htmlFor="size-width">Width</label>
                                    <input
                                        className={styles.input}
                                        id="size-width"
                                        name="sizeWidth"
                                        type="number"
                                        value={form.sizeWidth}
                                        onChange={handleChange}
                                    />
                                    {errors.sizeWidth && <div style={{ color: 'red', fontSize: '0.85rem' }}>{errors.sizeWidth}</div>}
                                </div>
                                <div className={styles.sizeItem}>
                                    <label className={styles.label} htmlFor="size-height">Height</label>
                                    <input
                                        className={styles.input}
                                        id="size-height"
                                        name="sizeHeight"
                                        type="number"
                                        value={form.sizeHeight}
                                        onChange={handleChange}
                                    />
                                    {errors.sizeHeight && <div style={{ color: 'red', fontSize: '0.85rem' }}>{errors.sizeHeight}</div>}
                                </div>
                            </div>
                        </fieldset>

                        <div className={styles.row}>
                            <label className={styles.label} htmlFor="product-weight">Weight</label>
                            <input
                                className={styles.input}
                                id="product-weight"
                                name="weight"
                                type="text"
                                value={form.weight}
                                onChange={handleChange}
                            />
                            {errors.weight && <div style={{ color: 'red', fontSize: '0.85rem' }}>{errors.weight}</div>}
                        </div>
                    </form>
                </div>

                <footer className={styles.footer}>
                    <div className={styles.controls}>
                        <button type="button" className={`${styles.button} ${styles.cancel}`} onClick={props.onClose}>Cancel</button>
                        <button type="button" className={`${styles.button} ${styles.confirm}`} onClick={handleConfirm} disabled={Object.keys(errors).length > 0}>Confirm</button>
                    </div>
                </footer>
            </div>
        </div>
    );
}

export default ProductForm;
