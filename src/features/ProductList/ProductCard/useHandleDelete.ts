
import { useAppDispatch } from "../../../app/hooks";
import { deleteProduct } from "../../products/productsThunks";
import { useCallback, useState } from "react";

function useHandleDelete(id: number) {
    const [showConfirm, setShowConfirm] = useState(false);
    const dispatch = useAppDispatch();

    const handleDelete = useCallback(() => {
        void dispatch(deleteProduct(id));
    }, [dispatch, id]);

    return {
        handleDelete,
        showConfirm,
        setShowConfirm,
    };
}

export default useHandleDelete;