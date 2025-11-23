import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { selectSortedProducts } from "../../products/productsSelectors";
import { fetchProducts } from "../../products/productsThunks";

function useFetchProducts() {
    const dispatch = useAppDispatch();

    const products = useAppSelector(selectSortedProducts);
    const status = useAppSelector((state) => state.products.status);
    const error = useAppSelector((state) => state.products.error);

    useEffect(() => {
        if (status === "idle") {
            void dispatch(fetchProducts());
        }
    }, [dispatch, status]);

    const isLoading = status === "loading";
    const isError = status === "failed";

    return { products, isLoading, isError, error };
}

export default useFetchProducts;