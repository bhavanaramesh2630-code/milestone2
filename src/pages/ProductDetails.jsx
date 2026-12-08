import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://fakestoreapi.com/products/${id}`, { signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error('Product not found'); return response.json(); })
      .then(setProduct).catch(err => { if (err.name !== 'AbortError') setError(err.message); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [id]);

  if (loading) return <div className="state-message"><div className="loader"></div><p>Loading product...</p></div>;
  if (error || !product) return <div className="state-message"><h2>Product unavailable</h2><p>{error}</p><Link className="text-button" to="/">Back to shop</Link></div>;

  return <section className="details-page"><Link to="/" className="back-link">← Back to shop</Link><div className="details-layout">
    <div className="details-image"><img src={product.image} alt={product.title}/></div>
    <div className="details-copy"><p className="eyebrow">{product.category}</p><h1>{product.title}</h1><div className="rating detail-rating"><span>★</span> {product.rating?.rate} <small>({product.rating?.count} reviews)</small></div><p className="detail-price">${product.price.toFixed(2)}</p><p className="description">{product.description}</p><button className="primary-button add-detail" onClick={() => addToCart(product)}>Add to cart <span>＋</span></button><p className="delivery-note">✓ Secure checkout · Easy everyday shopping</p></div>
  </div></section>;
}