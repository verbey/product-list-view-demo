import styles from "./ConfirmationModal.module.css";

type ConfirmDeletionModalProps = {
    visible: boolean;
    onCancel: () => void;
    onConfirm: () => void;
};

function ConfirmDeletionModal(props: ConfirmDeletionModalProps) {
    if (!props.visible) return null;
    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <p className={styles.message}>Are you sure you want to delete this product?</p>
                <div className={styles.actions}>
                    <button className={`${styles.button} ${styles.cancelButton}`} onClick={props.onCancel}>Cancel</button>
                    <button className={`${styles.button} ${styles.confirmButton}`} onClick={props.onConfirm}>Confirm</button>
                </div>
            </div>
        </div>
    );
}

export default ConfirmDeletionModal;