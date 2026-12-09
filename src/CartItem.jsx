import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity, selectCartItems, selectCartCount } from './CartSlice.jsx';
import { money } from './cartLogic.js';
import './CartItem.css';

export default function CartItem({ onContinueShopping }) {
  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  // Prices are stored in integer cents. Totals update with Redux state.
  const calculateTotalCost = item => item.price * item.quantity;
  const calculateTotalAmount = () => items.reduce(
    (sum, item) => sum + calculateTotalCost(item), 0
  );
  const dispatch = useDispatch();
  const [checkoutMessage, setCheckoutMessage] = useState(false);
  const handleIncrement = item => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
  const handleDecrement = item => {
    if (item.quantity <= 1) {
      dispatch(removeItem(item.id));
    } else {
      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
    }
  };
  const handleRemove = item => dispatch(removeItem(item.id));

  return (
    <section className="cart-page">
      <div className="catalog-intro"><p className="eyebrow">YOUR SELECTION</p><h1>Shopping Cart</h1><p>{count} {count === 1 ? 'plant' : 'plants'} ready to make your home greener.</p></div>
      {items.length === 0 ? (
        <div className="empty-cart"><h2>Your cart is waiting to grow.</h2><p>Explore our collection and add a plant to get started.</p><p>Total Cart Amount: {money(calculateTotalAmount())}</p><button className="primary-button" onClick={onContinueShopping}>Continue Shopping</button></div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map(item => (
              <article className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} className="cart-item-image"/>
                <div className="cart-item-details"><h2 className="cart-item-name">{item.name}</h2><p className="cart-item-cost">Unit price: {money(item.price)}</p>
                  <div className="quantity-controls"><button aria-label={`Decrease ${item.name} quantity`} onClick={() => handleDecrement(item)}>−</button><span aria-live="polite">{item.quantity}</span><button aria-label={`Increase ${item.name} quantity`} onClick={() => handleIncrement(item)}>+</button></div>
                  <button className="delete-button" onClick={() => handleRemove(item)}>Delete</button>
                </div>
                <div className="cart-item-total"><small>Item total</small><strong>{money(calculateTotalCost(item))}</strong></div>
              </article>
            ))}
          </div>
          <aside className="cart-summary"><h2>Order summary</h2><div className="summary-line"><span>Plants</span><strong>{count}</strong></div><div className="summary-line total"><span>Total Cart Amount</span><strong aria-live="polite">{money(calculateTotalAmount())}</strong></div><button className="primary-button checkout-button" onClick={() => setCheckoutMessage(true)}>Checkout</button>{checkoutMessage && <p role="status" className="checkout-message">Coming Soon! Online checkout is not available yet.</p>}<button className="secondary-button" onClick={onContinueShopping}>Continue Shopping</button><p className="summary-note">This is an educational demo. No payments are collected.</p></aside>
        </div>
      )}
    </section>
  );
}
