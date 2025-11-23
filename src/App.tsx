import "./App.css"
import ProductCardList from "./features/ProductList/ProductCardList/ProductCardList"

export const App = () => (
  <div className="App">
    <header className="appHeader">
      <nav>
        <h1>Product List View Demo</h1>
      </nav>
      <main>
        <ProductCardList />
      </main>
    </header>
  </div>
)
