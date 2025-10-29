import React from 'react';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { cartItems, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <h1>购物车</h1>
        <div className="empty-cart">
          <p>您的购物车是空的</p>
          <button onClick={() => window.location.href = '#products'}>
            继续购物
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>购物车</h1>
      
      <div className="cart-items">
        {cartItems.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} />
            <div className="item-details">
              <h3>{item.name}</h3>
              <p>¥{item.price}</p>
            </div>
            <div className="quantity-controls">
              <button 
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button 
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
              >
                +
              </button>
            </div>
            <div className="item-total">
              ¥{(item.price * item.quantity).toFixed(2)}
            </div>
            <button 
              onClick={() => removeFromCart(item.id)}
              className="remove-btn"
            >
              删除
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="total-section">
          <h3>总计: ¥{cartTotal.toFixed(2)}</h3>
        </div>
        <div className="cart-actions">
          <button onClick={clearCart} className="clear-btn">
            清空购物车
          </button>
          <button className="checkout-btn">
            结算
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;