import React from 'react';
import ProductList from '../components/product/ProductList';

const ProductPage = () => {
  return (
    <div className="product-page">
      <div className="page-header">
        <h1>所有商品</h1>
        <p>发现我们精选的商品系列</p>
      </div>
      <ProductList />
    </div>
  );
};

export default ProductPage;