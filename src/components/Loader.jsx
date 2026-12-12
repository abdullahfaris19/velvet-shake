
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

function Loader() {

  const loaderRef = useRef(null);

  useGSAP(() => {

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) {
      gsap.set(loaderRef.current, {
        display: 'none'
      });
      return;
    }

    const timeline = gsap.timeline();

    timeline
      .from('.loader-logo span', {
        y: 100,
        opacity: 0,
        stagger: 0.15,
        duration: 0.7,
        ease: 'back.out(1.5)'
      })
      .to('.loader-progress-fill', {
        width: '100%',
        duration: 1,
        ease: 'power2.inOut'
      }, '-=0.4')
      .to('.loader-logo', {
        scale: 1.15,
        opacity: 0,
        duration: 0.3
      })
      .to(loaderRef.current, {
        yPercent: -100,
        duration: 0.8,
        ease: 'power4.inOut'
      })
      .set(loaderRef.current, {
        display: 'none'
      });

  }, {
    scope: loaderRef
  });

  return (
    <div
      className="page-loader"
      ref={loaderRef}
      aria-hidden="true"
    >

      <div className="loader-logo">
        <span>VELVET</span>
        <span>SHAKE.</span>
      </div>

      <p>GOOD THINGS ARE SHAKING...</p>

      <div className="loader-progress">
        <div className="loader-progress-fill"></div>
      </div>

    </div>
  );
}

export default Loader;
