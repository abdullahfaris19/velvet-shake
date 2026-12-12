
import { useState } from 'react';

import {
  FiInstagram,
  FiFacebook,
  FiYoutube,
  FiArrowUp,
  FiArrowRight
} from 'react-icons/fi';

function Footer() {

  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(event) {

    event.preventDefault();

    if (!email.trim()) return;

    setSubscribed(true);
    setEmail('');

  }

  return (
    <footer className="footer">

      <div className="footer-top">

        <div className="footer-newsletter">

          <span>THE GOOD STUFF.</span>

          <h2>
            STAY<br />
            <strong>SWEET.</strong>
          </h2>

          <p>
            Get a little sweetness in your inbox.
            New flavours, updates and good vibes.
          </p>

          <form
            className="newsletter-form"
            onSubmit={handleSubscribe}
          >

            <input
              type="email"
              placeholder="Your email address"
              aria-label="Email address"
              value={email}
              onChange={event =>
                setEmail(event.target.value)
              }
              required
            />

            <button
              type="submit"
              aria-label="Subscribe"
            >
              <FiArrowRight />
            </button>

          </form>

          {subscribed && (

            <p
              className="subscribe-message"
              role="status"
            >
              Thanks! This is a demo subscription.
            </p>

          )}

        </div>

        <div className="footer-links">

          <div>

            <h3>EXPLORE</h3>

            <a href="#home">Home</a>
            <a href="#flavours">Flavours</a>
            <a href="#customise">Customise</a>
            <a href="#story">Our Story</a>

          </div>

          <div>

            <h3>SAY HELLO</h3>

            <p>Velvet Shake</p>
            <p>Sri Lanka</p>

            <div className="social-links">

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FiInstagram />
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FiFacebook />
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <FiYoutube />
              </a>

            </div>

          </div>

        </div>

      </div>

      <div className="footer-wordmark">

        <span>VELVET SHAKE.</span>

        <div className="footer-drips" aria-hidden="true">

          {Array.from({ length: 9 }, (_, index) => (

            <span
              key={index}
              style={{
                '--i': index,
                '--drip-height': `${25 + (index % 4) * 20}px`
              }}
            />

          ))}

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} Velvet Shake.
          All rights reserved.
        </p>

        <p>
          Designed & Developed by{' '}
          <a
            href="https://abdullahfaris19.github.io/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Abdullah Faris
          </a>
        </p>

        <button
          className="back-to-top"
          aria-label="Back to top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia(
                '(prefers-reduced-motion: reduce)'
              ).matches ? 'instant' : 'smooth'
            })
          }
        >
          <FiArrowUp />
        </button>

      </div>

    </footer>
  );
}

export default Footer;
