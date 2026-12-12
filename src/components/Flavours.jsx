
import { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import products from '../data/products';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Flavours({ addToCart }) {

  const [category, setCategory] = useState('All');

  const categories = [
    'All',
    'Fruity',
    'Chocolate',
    'Classic'
  ];

  const gridRef = useRef(null);

useGSAP(() => {

  if (
    window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
  ) return;

  gsap.from('.product-card', {
    y: 50,
    opacity: 0,
    scale: 0.95,
    duration: 0.7,
    stagger: 0.1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: gridRef.current,
      start: 'top 90%',
      once: true
    }
  });

}, {
  scope: gridRef,
  dependencies: [category],
  revertOnUpdate: true
});

  const filteredProducts =
    category === 'All'
      ? products
      : products.filter(
          product => product.category === category
        );

  return (
    <section className="flavours-section" id="flavours">

      <div className="section-heading">
        <span>FIND YOUR OBSESSION</span>

        <h2>
          GOOD VIBES.<br />
          <strong>GREAT SHAKES.</strong>
        </h2>

        <p>
          Whatever your mood, we've got a shake for it.
        </p>
      </div>

      <div className="category-filters">

        {categories.map(item => (
          <button
            key={item}
            className={category === item ? 'active' : ''}
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
          >
            {item}
          </button>
        ))}

      </div>

      <div className="products-grid" ref={gridRef}>

        {filteredProducts.map(product => (

          <article
            className="product-card"
            key={product.id}
          >

            <div
              className="product-visual"
              style={{ backgroundColor: product.color }}
            >

              <span className="product-category">
                {product.category}
              </span>

              <img
                src={`${import.meta.env.BASE_URL}images/${product.image}`}
                alt={product.name}
                loading="lazy"
              />

            </div>

            <div className="product-info">

              <h3>{product.name}</h3>

              <p>{product.description}</p>

              <div className="product-bottom">

                <span>Rs. {product.price}</span>

                <button
                  className="add-cart-btn"
                  onClick={() => addToCart(product)}
                  aria-label={`Add ${product.name} to cart`}
                >
                  <FiPlus />
                </button>

              </div>

            </div>

          </article>

        ))}

      </div>

    </section>
  );
}

export default Flavours;
