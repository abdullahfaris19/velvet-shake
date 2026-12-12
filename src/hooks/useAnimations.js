
import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

export default function useAnimations(cartOpen) {

  useEffect(() => {

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion || cartOpen) return;

    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      anchors: true
    });

    const updateScroll = () => ScrollTrigger.update();

    lenis.on('scroll', updateScroll);

    const tick = time => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off('scroll', updateScroll);
      lenis.destroy();
    };

  }, [cartOpen]);

  useEffect(() => {

    const mm = gsap.matchMedia();

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {

        // Hero milkshake parallax
        gsap.to('.hero-visual', {
          y: 100,
          rotation: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
          }
        });

        // Animated hero background
        gsap.to('.hero-circle', {
          scale: 1.4,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
          }
        });

        // Section heading reveal
        gsap.utils.toArray(
          '.section-heading, .customiser-heading'
        ).forEach(element => {

          gsap.from(element, {
            y: 60,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 85%',
              once: true
            }
          });

        });

      }
    );

    // Magnetic buttons for desktop
    mm.add(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
      () => {

        const buttons = document.querySelectorAll(
          '.hero-btn, .story-cta, .custom-add-btn'
        );

        const cleanups = [];

        buttons.forEach(button => {

          const xTo = gsap.quickTo(button, 'x', {
            duration: 0.5,
            ease: 'power3.out'
          });

          const yTo = gsap.quickTo(button, 'y', {
            duration: 0.5,
            ease: 'power3.out'
          });

          const move = event => {

            const rect = button.getBoundingClientRect();

            const x =
              event.clientX - rect.left - rect.width / 2;

            const y =
              event.clientY - rect.top - rect.height / 2;

            xTo(x * 0.25);
            yTo(y * 0.35);

          };

          const leave = () => {
            xTo(0);
            yTo(0);
          };

          button.addEventListener('mousemove', move);
          button.addEventListener('mouseleave', leave);

          cleanups.push(() => {
            button.removeEventListener('mousemove', move);
            button.removeEventListener('mouseleave', leave);
            gsap.killTweensOf(button);
          });

        });

        return () => {
          cleanups.forEach(cleanup => cleanup());
        };

      }
    );

    ScrollTrigger.refresh();

    return () => mm.revert();

  }, []);

}
