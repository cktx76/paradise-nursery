
import React, { useEffect, useState } from 'react';
import AboutUs from './AboutUs.jsx';
import ProductList, { Navbar } from './ProductList.jsx';
import CartItem from './CartItem.jsx';
import './App.css';

const getPage = () => 
  ['plants', 'cart'].includes(window.location.hash.slice(1))
    ? window.location.hash.slice(1)
    : 'home';

export default function App() {
  const [page, setPage] = useState(getPage);

  useEffect(() => {
    const onHashChange = () => {
      setPage(getPage());
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', onHashChange);

    return () => 
      window.removeEventListener('hashchange', onHashChange);
  }, []);

  function navigate(nextPage) {
    setPage(nextPage);
    window.location.hash = nextPage;
    window.scrollTo(0, 0);
  }

  return (
    <>
      {page === 'home' ? (
        <main className="landing-page" id="home">
          <div className="landing-content">

            <div className="landing-intro">

              <span className="brand-kicker">
                EST. FOR PLANT LOVERS
              </span>

              <h1>
                Paradise<br/>Nursery<span>.</span>
              </h1>

              <p>Bring nature home.</p>

              <button
                className="primary-button get-started"
                onClick={() => navigate('plants')}
              >
                Get Started
                <span aria-hidden="true"> → </span>
              </button>

            </div>

            <AboutUs />

          </div>

          <div className="landing-footer">
            HOUSEPLANTS · SUCCULENTS · AROMATIC HERBS
          </div>

        </main>
      ) : (
        <>
          <Navbar page={page} navigate={navigate} />

          <main className="shop-main">

            {page === 'plants' ? (
              <ProductList />
            ) : (
              <CartItem
                onContinueShopping={() => navigate('plants')}
              />
            )}

          </main>

          <footer className="shop-footer">
            Paradise Nursery
            <span>Grow a little happiness.</span>
          </footer>
        </>
      )}
    </>
  );
}
