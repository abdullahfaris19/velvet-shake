
import { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import products from '../data/products';

function Flavours({ addToCart }) {

  const [category, setCategory] = useState('All');

  const categories = [
    'All',
    'Fruity',
    'Chocolate',
    'Classic'
  ];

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

      <div className="products-grid">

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
