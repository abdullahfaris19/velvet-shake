
import { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import {
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight
} from 'react-icons/fi';

import CinematicVideo from './CinematicVideo';

gsap.registerPlugin(useGSAP);

const flavours = [
  {
    id: 1,
    name: 'Strawberry Cloud',
    title: 'BERRY',
    subtitle: 'DREAMY.',
    description:
      'Fresh strawberries blended into a thick, creamy dream. Sweet, fruity and unapologetically extra.',
    image: 'strawberry.png',
    video: 'strawberry.mp4',
    color: '#F50057',
    accent: '#FFB5D0',
    price: 850
  },
  {
    id: 2,
    name: 'Choco Crush',
    title: 'CHOCOLATE',
    subtitle: 'OBSESSION.',
    description:
      'Rich chocolate, creamy goodness and a little extra indulgence in every delicious sip.',
    image: 'chocolate.png',
    video: 'chocolate.mp4',
    color: '#542B20',
    accent: '#E8B88A',
    price: 850
  },
  {
    id: 3,
    name: 'Mango Sunrise',
    title: 'TROPICAL',
    subtitle: 'GOODNESS.',
    description:
      'Golden mangoes blended into a refreshing tropical escape. Sunshine in every sip.',
    image: 'mango.png',
    video: 'mango.mp4',
    color: '#FF9100',
    accent: '#FFF0A3',
    price: 850
  }
];

function Hero() {

  const [active, setActive] = useState(0);

  const heroRef = useRef(null);

  const flavour = flavours[active];

  function nextFlavour() {

    setActive(previous =>
      (previous + 1) % flavours.length
    );

  }

  function previousFlavour() {

    setActive(previous =>
      (previous - 1 + flavours.length)
      % flavours.length
    );

  }

  useGSAP(() => {

    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) return;

    gsap.fromTo(
      '.cinematic-hero-copy > *',
      {
        y: 35,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out'
      }
    );

    gsap.fromTo(
      '.cinematic-container',
      {
        scale: 0.94,
        opacity: 0
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out'
      }
    );

  }, {
    scope: heroRef,
    dependencies: [active],
    revertOnUpdate: true
  });

  return (
    <section
      className="hero cinematic-hero"
      id="home"
      ref={heroRef}
      style={{
        backgroundColor: flavour.color,
        '--hero-accent': flavour.accent
      }}
    >

      <div className="cinematic-hero-layout">

        {/* Left side: Product information */}

        <div className="cinematic-hero-copy">

          <span className="cinematic-eyebrow">
            THICK SHAKES. GOOD VIBES.
          </span>

          <h1 className="cinematic-title">

            <span>{flavour.title}</span>

            <span className="cinematic-title-accent">
              {flavour.subtitle}
            </span>

          </h1>

          <h2 className="cinematic-flavour-name">
            {flavour.name}
          </h2>

          <p className="cinematic-description">
            {flavour.description}
          </p>

          <div className="cinematic-hero-actions">

            <a
              href="#flavours"
              className="hero-btn cinematic-shop-button"
            >
              Explore Flavours
              <FiArrowUpRight />
            </a>

            <span className="cinematic-price">
              Rs. {flavour.price}
            </span>

          </div>

        </div>

        {/* Right side: Cinematic video */}

        <div className="hero-visual cinematic-hero-visual">

          <CinematicVideo
            key={flavour.id}
            flavour={flavour}
          />

        </div>

      </div>

      {/* Flavour navigation */}

      <div className="cinematic-navigation">

        <button
          type="button"
          className="cinematic-arrow"
          onClick={previousFlavour}
          aria-label="Previous flavour"
        >
          <FiChevronLeft />
        </button>

        <div className="cinematic-flavour-selector">

          {flavours.map((item, index) => (

            <button
              type="button"
              key={item.id}
              className={`cinematic-flavour-option ${
                active === index ? 'active' : ''
              }`}
              onClick={() => setActive(index)}
              aria-pressed={active === index}
            >

              <span
                className="cinematic-flavour-dot"
                style={{
                  backgroundColor: item.accent
                }}
              ></span>

              <span>{item.name}</span>

            </button>

          ))}

        </div>

        <button
          type="button"
          className="cinematic-arrow"
          onClick={nextFlavour}
          aria-label="Next flavour"
        >
          <FiChevronRight />
        </button>

      </div>

      <div className="cinematic-counter">

        <strong>
          {String(active + 1).padStart(2, '0')}
        </strong>

        <span>/</span>

        <span>
          {String(flavours.length).padStart(2, '0')}
        </span>

      </div>

    </section>
  );
}

export default Hero;
