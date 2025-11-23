
import { useAppDispatch } from "../../../app/hooks";
import { deleteProduct } from "../../products/productsThunks";
import { useCallback } from "react";
const useHandleDelete = (id: number) => {
    const dispatch = useAppDispatch();
    return useCallback(() => {
        void dispatch(deleteProduct(id));
    }, [dispatch, id]);
};

export default useHandleDelete;