
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function Story() {

  const container = useRef(null);

  const manifesto =
    'Life is too short for boring shakes. We believe every sip should be thick, dreamy, colourful and unapologetically extra.';

  useGSAP(() => {

    const mm = gsap.matchMedia();

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {

        gsap.fromTo(
          '.manifesto-word',
          {
            color: '#D8C5C7'
          },
          {
            color: '#390B36',
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.manifesto-text',
              start: 'top 80%',
              end: 'bottom 35%',
              scrub: true
            }
          }
        );

        gsap.from('.story-card', {
          y: 70,
          opacity: 0,
          duration: 0.9,
          stagger: 0.2,
          scrollTrigger: {
            trigger: '.story-cards',
            start: 'top 85%',
            once: true
          }
        });

      }
    );

    return () => mm.revert();

  }, {
    scope: container
  });

  return (
    <section
      className="story-section"
      id="story"
      ref={container}
    >

      <div className="story-top">

        <span className="story-label">
          THE VELVET PHILOSOPHY
        </span>

        <span className="story-decoration">✳</span>

      </div>

      <h2 className="manifesto-text">

        {manifesto.split(' ').map((word, index) => (

          <span
            className="manifesto-word"
            key={index}
          >
            {word}{' '}
          </span>

        ))}

      </h2>

      <div className="story-intro">

        <div>
          <span>MADE WITH LOVE.</span>

          <h3>More than just a milkshake.</h3>
        </div>

        <p>
          Velvet Shake is all about celebrating the
          little moments. From fruity favourites to
          chocolate-loaded creations, our shakes are
          designed to make every day a little sweeter.
          Because happiness deserves an extra topping.
        </p>

      </div>

      <div className="story-cards">

        <article className="story-card story-pink">

          <span>01 / THE FLAVOURS</span>

          <h3>06<span>+</span></h3>

          <h4>Dreamy Flavours</h4>

          <p>
            A delicious flavour for every kind of mood.
          </p>

        </article>

        <article className="story-card story-orange">

          <span>02 / THE EXPERIENCE</span>

          <h3>100<span>%</span></h3>

          <h4>Good Vibes</h4>

          <p>
            Big flavours, bold colours and happy moments.
          </p>

        </article>

        <article className="story-card story-purple">

          <span>03 / YOUR CREATION</span>

          <h3>∞</h3>

          <h4>Possibilities</h4>

          <p>
            Your favourite flavours, your own rules.
          </p>

        </article>

      </div>

      <a href="#customise" className="story-cta">
        Create Your Happy Moment ↗
      </a>

    </section>
  );
}

export default Story;
