import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, increase, decrease, remove, total } = useCart();
  if (!cart.length) return <section className="empty-cart"><div className="empty-icon">♡</div><p className="eyebrow">YOUR BAG</p><h1>Your cart is taking a little break.</h1><p>Looks like you haven't added anything yet.</p><Link to="/" className="primary-button">Continue shopping <span>→</span></Link></section>;

  return <section className="cart-page"><p className="eyebrow">YOUR BAG</p><h1>Shopping cart</h1><div className="cart-layout"><div className="cart-items">{cart.map(item => <article className="cart-item" key={item.id}>
    <Link to={`/product/${item.id}`} className="cart-thumb"><img src={item.image} alt={item.title}/></Link>
    <div className="cart-item-info"><Link to={`/product/${item.id}`} className="cart-item-title">{item.title}</Link><p>${item.price.toFixed(2)}</p><button className="remove-button" onClick={() => remove(item.id)}>Remove</button></div>
    <div className="quantity-control"><button aria-label="Decrease quantity" onClick={() => decrease(item.id)}>−</button><span>{item.quantity}</span><button aria-label="Increase quantity" onClick={() => increase(item.id)}>＋</button></div>
    <strong className="line-total">${(item.price * item.quantity).toFixed(2)}</strong>
  </article>)}</div><aside className="order-summary"><h2>Order summary</h2><div className="summary-line"><span>Subtotal</span><span>${total.toFixed(2)}</span></div><div className="summary-line"><span>Shipping</span><span>Free</span></div><div className="summary-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div><button className="primary-button checkout-button" onClick={() => alert('Checkout is a demo feature for this project.')}>Continue to checkout <span>→</span></button><Link to="/" className="continue-link">← Continue shopping</Link></aside></div></section>;
}