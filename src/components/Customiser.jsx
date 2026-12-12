
import { useState } from 'react';
import { FiShoppingBag, FiCheck } from 'react-icons/fi';

const flavours = [
  {
    name: 'Strawberry',
    image: 'strawberry.png',
    color: '#F50057',
    background: '#FFD1DC'
  },
  {
    name: 'Chocolate',
    image: 'chocolate.png',
    color: '#542B20',
    background: '#D9B99B'
  },
  {
    name: 'Mango',
    image: 'mango.png',
    color: '#FF9100',
    background: '#FFE19C'
  },
  {
    name: 'Vanilla',
    image: 'vanilla.png',
    color: '#B89A63',
    background: '#F5E5C3'
  }
];

const sizes = [
  { name: 'Small', price: -150, scale: 0.8 },
  { name: 'Regular', price: 0, scale: 1 },
  { name: 'Large', price: 200, scale: 1.15 }
];

const toppingOptions = [
  'Whipped Cream',
  'Chocolate Sauce',
  'Cookie Crumbs',
  'Sprinkles'
];

function Customiser({ addToCart }) {

  const [flavour, setFlavour] = useState(flavours[0]);
  const [thickness, setThickness] = useState(50);
  const [size, setSize] = useState(sizes[1]);
  const [toppings, setToppings] = useState([]);

  const thicknessLabel =
    thickness < 34
      ? 'Smooth'
      : thickness < 67
        ? 'Thick'
        : 'Extra Thick';

  const totalPrice =
    850 + size.price + toppings.length * 100;

  function toggleTopping(topping) {

    setToppings(previous =>
      previous.includes(topping)
        ? previous.filter(item => item !== topping)
        : [...previous, topping]
    );

  }

  function handleAddToCart() {

    const customShake = {
      id: `custom-${flavour.name}-${size.name}-${thicknessLabel}-${[...toppings].sort().join('-')}`,

      name: `${flavour.name} Custom Shake`,

      price: totalPrice,

      image: flavour.image,

      color: flavour.background,

      description: [
        size.name,
        thicknessLabel,
        ...toppings
      ].join(' | '),

      custom: true
    };

    addToCart(customShake);

  }

  return (
    <section className="customiser-section" id="customise">

      <div className="customiser-heading">

        <span>YOUR SHAKE. YOUR RULES.</span>

        <h2>MAKE IT <strong>YOURS.</strong></h2>

        <p>
          A little extra? A little thicker?
          Create your perfect shake.
        </p>

      </div>

      <div className="customiser-grid">

        {/* Live product preview */}

        <div
          className="custom-preview"
          style={{
            backgroundColor: flavour.background,
            '--shake-color': flavour.color
          }}
        >

          <span className="preview-label">
            YOUR MASTERPIECE
          </span>

          <div className="preview-circle"></div>

          <span className="preview-star star-left">✦</span>
          <span className="preview-star star-right">✧</span>

          <div
            className="custom-image-wrapper"
            style={{
              transform: `scale(${size.scale})`
            }}
          >

            <img
              src={`${import.meta.env.BASE_URL}images/${flavour.image}`}
              alt={`${flavour.name} custom milkshake`}
              className="custom-image"
              style={{
                transform: `scaleX(${1 + thickness / 500})`
              }}
            />

          </div>

          <div className="preview-details">

            <h3>{flavour.name} Dream</h3>

            <p>
              {size.name} · {thicknessLabel}
            </p>

            {toppings.length > 0 && (
              <div className="preview-toppings">
                {toppings.map(topping => (
                  <span key={topping}>
                    {topping}
                  </span>
                ))}
              </div>
            )}

          </div>

        </div>

        {/* Customisation controls */}

        <div className="custom-controls">

          <div className="custom-group">

            <h3>01. Choose your flavour</h3>

            <div className="custom-flavours">

              {flavours.map(item => (

                <button
                  key={item.name}
                  className={`custom-flavour ${
                    flavour.name === item.name
                      ? 'active'
                      : ''
                  }`}
                  onClick={() => setFlavour(item)}
                  aria-pressed={flavour.name === item.name}
                >

                  <span
                    className="custom-color"
                    style={{ backgroundColor: item.color }}
                  >
                    {flavour.name === item.name && (
                      <FiCheck />
                    )}
                  </span>

                  {item.name}

                </button>

              ))}

            </div>

          </div>

          <div className="custom-group">

            <div className="custom-group-heading">

              <h3>02. How thick?</h3>

              <span>{thicknessLabel}</span>

            </div>

            <input
              type="range"
              min="0"
              max="100"
              value={thickness}
              onChange={event =>
                setThickness(Number(event.target.value))
              }
              className="thickness-slider"
              aria-label="Milkshake thickness"
              aria-valuetext={thicknessLabel}
            />

            <div className="slider-labels">
              <span>Smooth</span>
              <span>Extra Thick</span>
            </div>

          </div>

          <div className="custom-group">

            <h3>03. Choose your size</h3>

            <div className="size-options">

              {sizes.map(item => (

                <button
                  key={item.name}
                  className={`size-option ${
                    size.name === item.name
                      ? 'active'
                      : ''
                  }`}
                  onClick={() => setSize(item)}
                  aria-pressed={size.name === item.name}
                >

                  <strong>{item.name}</strong>

                  <span>
                    {item.price === 0
                      ? 'Standard'
                      : item.price > 0
                        ? `+ Rs. ${item.price}`
                        : `- Rs. ${Math.abs(item.price)}`
                    }
                  </span>

                </button>

              ))}

            </div>

          </div>

          <div className="custom-group">

            <h3>04. Make it extra</h3>

            <div className="topping-options">

              {toppingOptions.map(topping => (

                <label
                  className={`topping-option ${
                    toppings.includes(topping)
                      ? 'active'
                      : ''
                  }`}
                  key={topping}
                >

                  <input
                    type="checkbox"
                    checked={toppings.includes(topping)}
                    onChange={() => toggleTopping(topping)}
                  />

                  <span>{topping}</span>

                  <small>+ Rs. 100</small>

                </label>

              ))}

            </div>

          </div>

          <div className="custom-total">

            <div>
              <span>Your shake total</span>
              <h3>Rs. {totalPrice.toLocaleString()}</h3>
            </div>

            <button
              className="custom-add-btn"
              onClick={handleAddToCart}
            >
              <FiShoppingBag />
              Add to Bag
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Customiser;
