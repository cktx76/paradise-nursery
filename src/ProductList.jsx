import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, selectCartItems, selectCartCount } from './CartSlice.jsx';
import { money } from './cartLogic.js';
import './ProductList.css';

// Each illustration is included locally, so no remote image service is needed.
const images = import.meta.glob('./assets/*.svg', { eager: true, query: '?url', import: 'default' });
const plant = (id, name, price, description) => ({ id, name, price, description, image: images[`./assets/${id}.svg`] });

export const plantsArray = [
  { category: 'Lush Foliage', subtitle: 'Statement leaves for your favorite spaces.', plants: [
    plant('monstera','Monstera',2800,'Iconic split leaves with a tropical feel. Bright, indirect light.'),
    plant('snake','Snake Plant',1800,'Upright, architectural leaves. Low-maintenance and drought-tolerant.'),
    plant('pothos','Golden Pothos',1500,'Trailing heart-shaped leaves. A forgiving plant for beginners.'),
    plant('rubber','Rubber Plant',2500,'Glossy, broad leaves. Enjoys a bright spot away from direct sun.'),
    plant('peace','Peace Lily',2200,'Elegant white blooms and deep-green foliage. Keep soil lightly moist.'),
    plant('fern','Boston Fern',2000,'Feathery fronds that love humidity and filtered light.'),
  ]},
  { category: 'Succulents & Cacti', subtitle: 'Small wonders that thrive with less water.', plants: [
    plant('aloe','Aloe Vera',1400,'Sculptural, fleshy leaves. Allow soil to dry between watering.'),
    plant('jade','Jade Plant',1600,'Rounded, glossy leaves and a compact tree-like shape.'),
    plant('echeveria','Echeveria',1200,'A pastel rosette that enjoys bright light and dry soil.'),
    plant('zebra','Zebra Haworthia',1300,'Striped, pointed leaves. Compact enough for a sunny desk.'),
    plant('cactus','Bunny Ears Cactus',1700,'Playful flat pads. Handle carefully and water sparingly.'),
    plant('pearls','String of Pearls',1900,'Cascading strands of bead-like leaves. Loves a bright window.'),
  ]},
  { category: 'Aromatic Herbs', subtitle: 'Fresh fragrance for windowsills and kitchens.', plants: [
    plant('lavender','Lavender',1800,'Fragrant purple flowers. Prefers sunshine and well-draining soil.'),
    plant('mint','Mint',1100,'Fresh, cooling leaves. Keep evenly moist in a bright location.'),
    plant('rosemary','Rosemary',1500,'Needle-like evergreen leaves with a woodsy aroma.'),
    plant('basil','Sweet Basil',1000,'Soft aromatic leaves, ideal for a sunny kitchen windowsill.'),
    plant('thyme','Thyme',1200,'Tiny fragrant leaves. Thrives in bright light and well-drained soil.'),
    plant('lemongrass','Lemongrass',1400,'Tall, citrus-scented blades. Enjoys warmth and plenty of light.'),
  ]},
];

export function Navbar({ page, navigate }) {
  const count = useSelector(selectCartCount);
  const link = (target, label) => <a href={`#${target}`} onClick={e => { e.preventDefault(); navigate(target); }} aria-current={page === target ? 'page' : undefined}>{label}</a>;
  return (
    <header className="navbar">
      <a className="brand" href="#home" onClick={e => { e.preventDefault(); navigate('home'); }}>
        <svg viewBox="0 0 40 40" width="42" height="42" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#e9f0d8"/><path d="M20 30V15M20 22C8 22 8 9 8 9c11 0 15 5 12 13M20 19C20 7 32 7 32 7c0 11-4 15-12 12" fill="#537d46" stroke="#254c38" strokeWidth="1.5" strokeLinejoin="round"/></svg>
        <span>Paradise Nursery<small>BRING NATURE HOME</small></span>
      </a>
      <nav aria-label="Main navigation">{link('home','Home')}{link('plants','Plants')}{link('cart','Cart')}</nav>
      <a className="cart-icon" href="#cart" aria-label={`Shopping cart, ${count} items`} onClick={e => { e.preventDefault(); navigate('cart'); }}>
        <svg viewBox="0 0 28 28" width="31" height="31" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M2 4h4l3 14h13l3-10H7"/><circle cx="11" cy="23" r="1.5"/><circle cx="21" cy="23" r="1.5"/></svg>
        <span className="cart-count" aria-live="polite">{count}</span>
      </a>
    </header>
  );
}

export default function ProductList() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const addedIds = new Set(items.map(item => item.id));
  const handleAddToCart = product => { if (!addedIds.has(product.id)) dispatch(addItem(product)); };
  return (
    <div className="product-list">
      <div className="catalog-intro"><p className="eyebrow">THE GREEN COLLECTION</p><h1>Find your next plant.</h1><p>18 thoughtfully selected plants for every kind of home.</p></div>
      <nav className="category-links" aria-label="Plant categories">{plantsArray.map((group,index) => <a key={group.category} href={`#category-${index}`} onClick={e => {e.preventDefault(); document.getElementById(`category-${index}`).scrollIntoView({behavior:'smooth'});}}>{group.category}</a>)}</nav>
      {plantsArray.map((group,index) => (
        <section className="plant-category" id={`category-${index}`} key={group.category}>
          <div className="category-heading"><div><h2>{group.category}</h2><p>{group.subtitle}</p></div><span>{group.plants.length} plants</span></div>
          <div className="product-grid">
            {group.plants.map(product => (
              <article className="product-card" key={product.id}>
                <img className="product-image" src={product.image} alt={`${product.name} illustration`} loading="lazy"/>
                <div className="product-info"><h3>{product.name}</h3><p className="product-description">{product.description}</p><p className="product-price">{money(product.price)}</p>
                  <button className="primary-button add-to-cart" disabled={addedIds.has(product.id)} onClick={() => handleAddToCart(product)}>{addedIds.has(product.id) ? 'Added to Cart' : 'Add to Cart'}</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
