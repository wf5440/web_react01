import React from 'react';
import ProductList from '../components/product/ProductList';

const HomePage = () => {
  return (
    <div className="home-page">
      <section className="hero-banner">
        <div className="hero-content">
          <h2>欢迎来到电商平台</h2>
          <p>发现优质商品，享受购物乐趣</p>
          <button className="cta-button">开始购物</button>
        </div>
      </section>
      
      <section className="featured-products">
        <h2>热门商品</h2>
        <ProductList />
      </section>
    </div>
  );
};

export default HomePage;