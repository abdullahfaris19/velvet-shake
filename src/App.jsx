import Customiser from './components/Customiser';
import { useState, useEffect } from 'react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Flavours from './components/Flavours';
import Cart from './components/Cart';

import Marquee from './components/Marquee';
import Story from './components/Story';
import Footer from './components/Footer';
import Loader from './components/Loader';
import LiquidDivider from './components/LiquidDivider';
import ScrollProgress from './components/ScrollProgress';
import useAnimations from './hooks/useAnimations';

import './App.css';

function App() {

  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem('velvet-cart');
      const parsedCart = savedCart ? JSON.parse(savedCart) : [];
      return Array.isArray(parsedCart) ? parsedCart : [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  useAnimations(cartOpen);

  useEffect(() => {
    localStorage.setItem(
      'velvet-cart',
      JSON.stringify(cart)
    );
  }, [cart]);

  function addToCart(product) {

    setCart(previousCart => {

      const existingProduct = previousCart.find(
        item => item.id === product.id
      );

      if (existingProduct) {

        return previousCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );

      }

      return [
        ...previousCart,
        { ...product, quantity: 1 }
      ];

    });

    setCartOpen(true);
  }

  function updateQuantity(id, amount) {

    setCart(previousCart =>
      previousCart
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter(item => item.quantity > 0)
    );

  }

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  


return (
  <>
    <Loader />

    <ScrollProgress />

    <Navbar
      cartCount={cartCount}
      openCart={() => setCartOpen(true)}
    />

    <Hero />

    <Marquee />

    <Flavours addToCart={addToCart} />

    <LiquidDivider
      from="#FFF3E0"
      to="#390B36"
    />

    <Customiser addToCart={addToCart} />

    <LiquidDivider
      from="#390B36"
      to="#FF9100"
    />

    <Marquee />

    <Story />

    <LiquidDivider
      from="#FFF3E0"
      to="#F50057"
    />

    <Footer />

    <Cart
      cart={cart}
      isOpen={cartOpen}
      closeCart={() => setCartOpen(false)}
      updateQuantity={updateQuantity}
    />
  </>
);

}

export default App;

