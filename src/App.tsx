import styles from "./App.module.css"
import ProductCardList from "./features/ProductList/ProductCardList/ProductCardList"

export const App = () => (
  <div className={styles.App}>
    <header className={styles.appHeader}>
      <nav>
        <h1>Product List View Demo</h1>
      </nav>
      <main>
        <ProductCardList />
      </main>
    </header>
  </div>
)
