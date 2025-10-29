import React from 'react';
import { useCart } from '../../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    alert(`已添加 ${product.name} 到购物车`);
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-rating">
          {'★'.repeat(Math.floor(product.rating))}
          {'☆'.repeat(5 - Math.floor(product.rating))}
          <span>({product.rating})</span>
        </div>
        <div className="product-price">¥{product.price}</div>
        <button 
          onClick={handleAddToCart}
          className="add-to-cart-btn"
        >
          加入购物车
        </button>
      </div>
    </div>
  );
};

export default ProductCard;