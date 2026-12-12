
import {
  FiX,
  FiPlus,
  FiMinus,
  FiShoppingBag
} from 'react-icons/fi';

function Cart({
  cart,
  isOpen,
  closeCart,
  updateQuantity
}) {

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (!isOpen) return null;

  return (
    <>
      <div
        className="cart-overlay"
        onClick={closeCart}
      ></div>

      <aside
  className="cart-panel"
  aria-label="Shopping cart"
  data-lenis-prevent
                        >

        <div className="cart-header">

          <h2>YOUR BAG.</h2>

          <button
            onClick={closeCart}
            aria-label="Close cart"
          >
            <FiX />
          </button>

        </div>

        <div className="cart-items">

          {cart.length === 0 ? (

            <div className="empty-cart">

              <FiShoppingBag />

              <h3>Your bag is empty.</h3>

              <p>Let's shake things up!</p>

              <button onClick={closeCart}>
                Explore Flavours
              </button>

            </div>

          ) : (

            cart.map(item => (

              <div className="cart-item" key={item.id}>

                <img
                  src={`${import.meta.env.BASE_URL}images/${item.image}`}
                  alt={item.name}
                  style={{ backgroundColor: item.color }}
                />

                <div className="cart-item-info">

                  <h3>{item.name}</h3>

                    {item.custom && (
                    <p className="cart-custom-details">
                    {item.description}
                                        </p>
                )}

                    <p>Rs. {item.price}</p>

                  <div className="quantity-controls">

                    <button
                      onClick={() =>
                        updateQuantity(item.id, -1)
                      }
                      aria-label={`Decrease ${item.name} quantity`}
                    >
                      <FiMinus />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(item.id, 1)
                      }
                      aria-label={`Increase ${item.name} quantity`}
                    >
                      <FiPlus />
                    </button>

                  </div>

                </div>

              </div>

            ))

          )}

        </div>

        {cart.length > 0 && (

          <div className="cart-footer">

            <div className="cart-total">
              <span>Total</span>
              <strong>Rs. {total.toLocaleString()}</strong>
            </div>

            <button
              className="checkout-btn"
              onClick={() =>
                alert('Checkout will be available soon!')
              }
            >
              Checkout →
            </button>

          </div>

        )}

      </aside>
    </>
  );
}

export default Cart;
