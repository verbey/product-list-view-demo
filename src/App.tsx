import styles from "./App.module.css"
import ProductForm from "./features/ProductForm/ProductForm";
import ProductCardList from "./features/ProductList/ProductCardList/ProductCardList"
import useShowProductForm from "./useShowProductForm"

export const App = () => {
  const { isProductFormVisible, setIsProductFormVisible } = useShowProductForm();

  return (
    <div className={styles.App}>
      <header className={styles.appHeader}>
        <nav>
          <h1>Product List View Demo</h1>
        </nav>
        <main>
          <button onClick={() => { setIsProductFormVisible(true) }}>Add Product</button>
          <ProductCardList />
          {isProductFormVisible && <ProductForm onClose={() => { setIsProductFormVisible(false) }} />}
        </main>
      </header>
    </div>
  )
}