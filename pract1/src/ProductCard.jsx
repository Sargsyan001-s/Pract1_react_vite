import { useState } from 'react';
import './ProductCard.css';

function ProductCard({ name, price, image }) {
  const [quantity, setQuantity] = useState(0);

  const handleQuantityChange = (change) => {
    if (change === 'increase') {
      setQuantity(quantity + 1);
    } else if (change === 'decrease' && quantity > 0) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={image} alt={name} />
      </div>
      <div className="product-info">
        <h3 className="product-name">{name}</h3>
        <p className="product-price">{price.toLocaleString('ru-RU')} ₽</p>
      </div>
      <div className="product-actions">
        <div className="quantity-controls">
          <button 
            className="quantity-btn" 
            onClick={() => handleQuantityChange('decrease')}
            disabled={quantity === 0}
          >
            -
          </button>
          <span className="quantity">{quantity}</span>
          <button 
            className="quantity-btn" 
            onClick={() => handleQuantityChange('increase')}
          >
            +
          </button>
        </div>
        <button 
          className="add-to-cart-btn"
          onClick={() => handleQuantityChange('increase')}
        >
          Добавить в корзину
        </button>
      </div>
    </div>
  );
}

export default ProductCard;