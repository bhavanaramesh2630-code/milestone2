import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return <article className="product-card">
    <Link to={`/product/${product.id}`} className="product-image-wrap"><img src={product.image} alt={product.title} loading="lazy" /></Link>
    <div className="product-info">
      <p className="category-label">{product.category}</p>
      <Link to={`/product/${product.id}`} className="product-title">{product.title}</Link>
      <div className="rating"><span>★</span> {product.rating?.rate ?? '—'} <small>({product.rating?.count ?? 0})</small></div>
      <div className="product-bottom"><strong>${product.price.toFixed(2)}</strong><button className="small-add" onClick={() => addToCart(product)}>Add +</button></div>
    </div>
  </article>;
}