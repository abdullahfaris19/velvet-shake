
import { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { FiArrowUpRight } from 'react-icons/fi';

gsap.registerPlugin(useGSAP);

const flavours = [
  {
    name: 'Strawberry Cloud',
    image: 'strawberry.png',
    background: '#F50057',
    accent: '#FFB5D0',
    description: 'Real strawberries. Silky cream. Pure happiness.'
  },
  {
    name: 'Choco Crush',
    image: 'chocolate.png',
    background: '#542B20',
    accent: '#E8B88A',
    description: 'Rich chocolate. Thick texture. Ultimate indulgence.'
  },
  {
    name: 'Mango Sunrise',
    image: 'mango.png',
    background: '#FF9100',
    accent: '#FFF0A3',
    description: 'Golden mangoes. Tropical vibes. Sunshine in a glass.'
  }
];

function Hero() {

  const [active, setActive] = useState(0);
  const container = useRef(null);

  const flavour = flavours[active];

  useGSAP(() => {

    gsap.from('.hero-heading', {
      y: 80,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });

    gsap.from('.hero-image', {
      scale: 0.7,
      rotation: -15,
      opacity: 0,
      duration: 1.2,
      ease: 'back.out(1.5)'
    });

    gsap.from('.hero-details', {
      x: 50,
      opacity: 0,
      duration: 0.8
    });

  }, {
    scope: container,
    dependencies: [active],
    revertOnUpdate: true
  });

  return (
    <section
      id="home"
      ref={container}
      className="hero"
      style={{
        backgroundColor: flavour.background,
        '--accent': flavour.accent
      }}
    >

      <div className="hero-content">

        <div className="hero-heading">
          <span className="eyebrow">
            NOT YOUR AVERAGE SHAKE
          </span>

          <h1>
            EVERY<br />
            SIP HAS<br />
            A <span>STORY.</span>
          </h1>

          <a href="#flavours" className="hero-btn">
            Find Your Flavour <FiArrowUpRight />
          </a>
        </div>

        <div className="hero-visual">

          <div className="hero-circle"></div>

          <div className="decor star-one">✦</div>
          <div className="decor star-two">✧</div>
          <div className="decor star-three">✦</div>

          <img
            key={flavour.image}
            src={`${import.meta.env.BASE_URL}images/${flavour.image}`}
            alt={flavour.name}
            className="hero-image"
          />

          <div className="quality-stamp">
            100%<br />GOOD<br />VIBES
          </div>

        </div>

        <div className="hero-details">

          <span className="flavour-number">
            0{active + 1} / 03
          </span>

          <h2>{flavour.name}</h2>

          <p>{flavour.description}</p>

          <span className="price">Rs. 850</span>

        </div>

      </div>

      <div className="flavour-selector" id="flavours">

        {flavours.map((item, index) => (
          <button
            key={item.name}
            className={`flavour-option ${
              active === index ? 'selected' : ''
            }`}
            onClick={() => setActive(index)}
            aria-pressed={active === index}
          >

            <span
              className="flavour-dot"
              style={{ background: item.background }}
            ></span>

            <span>{item.name}</span>

            <FiArrowUpRight />

          </button>
        ))}

      </div>

    </section>
  );
}

export default Hero;
