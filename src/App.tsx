import styles from "./App.module.css"
import ProductForm from "./features/ProductForm/ProductForm";
import ProductCardList from "./features/ProductList/ProductCardList/ProductCardList"
import useShowProductForm from "./useShowProductForm"
import { useAppDispatch } from "./app/hooks";
import { createProduct } from "./features/products/productsThunks";
import type Product from "./types/Product";

export const App = () => {
  const dispatch = useAppDispatch();
  const { isProductFormVisible, setIsProductFormVisible } = useShowProductForm();

  const handleCreateProduct = (product: Product) => {
    void dispatch(createProduct(product));
    setIsProductFormVisible(false);
  };

  return (
    <div className={styles.App}>
      <header className={styles.appHeader}>
        <nav>
          <h1>Product List View Demo</h1>
        </nav>
        <main>
          <button onClick={() => { setIsProductFormVisible(true) }} className={styles.addProduct}>Add Product</button>
          <ProductCardList />
          {isProductFormVisible && (
            <ProductForm
              onClose={() => { setIsProductFormVisible(false) }}
              onConfirm={handleCreateProduct}
            />
          )}
        </main>
      </header>
    </div>
  )
}