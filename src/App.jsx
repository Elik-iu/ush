// App.jsx
import { useState } from 'react'
import './App.css'

// Компонент карточки товара
function ProductCard({ name, price, imageUrl }) {
  const [count, setCount] = useState(0)

  const handleAddToCart = () => {
    setCount(count + 1)
  }

  return (
    <div className="product-card">
      <img src={imageUrl} alt={name} className="product-image" />
      <div className="product-info">
        <h3 className="product-name">{name}</h3>
        <p className="product-price">{price} ₽</p>
        <button className="add-button" onClick={handleAddToCart}>
          Добавить в корзину
        </button>
        {count > 0 && (
          <div className="counter">
            Товаров в корзине: <span className="quantity">{count}</span>
          </div>
        )}
      </div>
    </div>
  )
}

// Главный компонент App
function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>☕ Кофейная Кофификс</h1>
        <p>Найдите свой идеальный вкус</p>
      </header>
      <div className="product-list">
        <ProductCard
          name="Эфиопия Сидамо"
          price="890"
          imageUrl="https://belcoffee.by/wp-content/uploads/2023/12/svezheobzharennyj_kofe-scaled.jpg"
        />
        <ProductCard
          name="Колумбия Супремо"
          price="950"
          imageUrl="https://cdn3.hipicon.com/images/bd/products/2025/02/13/noir-pit-coffee-co--noir-pit-colombia-su--173943589153932.jpg"
        />
        <ProductCard
          name="Цветной бурбон"
          price="1250"
          imageUrl="https://cdn1.ozone.ru/multimedia/1015629025.jpg"
        />
      </div>
    </div>
  )
}

export default App