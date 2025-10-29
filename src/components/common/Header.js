import React from 'react';
import { useCart } from '../../context/CartContext';

const Header = ({ currentPage, onNavigate }) => {
  const { cartItemsCount } = useCart();

  return (
    <header className="header">
      <div className="container">
        <div className="logo" onClick={() => onNavigate('home')}>
          <h1>电商平台</h1>
        </div>
        
        <nav className="nav">
          <button 
            className={currentPage === 'home' ? 'active' : ''}
            onClick={() => onNavigate('home')}
          >
            首页
          </button>
          <button 
            className={currentPage === 'products' ? 'active' : ''}
            onClick={() => onNavigate('products')}
          >
            商品
          </button>
          <button 
            className={currentPage === 'cart' ? 'active' : ''}
            onClick={() => onNavigate('cart')}
          >
            购物车 ({cartItemsCount})
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;