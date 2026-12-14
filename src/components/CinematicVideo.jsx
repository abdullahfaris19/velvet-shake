
import { useEffect, useRef, useState } from 'react';
import { FiPlay, FiPause } from 'react-icons/fi';

function CinematicVideo({ flavour }) {

  const videoRef = useRef(null);

  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);

  const [reducedMotion] = useState(() =>
    window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
  );

  const base = import.meta.env.BASE_URL;

  useEffect(() => {

    const video = videoRef.current;

    if (!video || reducedMotion) return;

    video.play().catch(() => {
      setPlaying(false);
    });

  }, [reducedMotion]);

  function togglePlayback() {

    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {

      video.play().catch(() => {
        setPlaying(false);
      });

    } else {

      video.pause();

    }

  }

  return (
    <div
      className="cinematic-container"
      style={{
        '--video-bg': flavour.color,
        '--video-accent': flavour.accent
      }}
    >

      {/* Fallback product image */}

      <div
        className={`cinematic-fallback ${
          loaded && !failed ? 'hidden' : ''
        }`}
      >

        <div className="cinematic-halo"></div>

        <img
          src={`${base}images/${flavour.image}`}
          alt={flavour.name}
          className="cinematic-poster"
        />

      </div>

      {/* Cinematic milkshake video */}

      {!failed && (

        <video
          ref={videoRef}
          className={`cinematic-video ${
            loaded ? 'visible' : ''
          }`}
          src={`${base}videos/${flavour.video}`}
          poster={`${base}images/${flavour.image}`}
          autoPlay={!reducedMotion}
          loop
          muted
          playsInline
          preload="metadata"
          onLoadedData={() => setLoaded(true)}
          onError={() => setFailed(true)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          aria-label={`${flavour.name} cinematic animation`}
        />

      )}

      {/* Play and pause control */}

      {!failed && (

        <button
          type="button"
          className="cinematic-play-button"
          onClick={togglePlayback}
          aria-label={
            playing
              ? 'Pause animation'
              : 'Play animation'
          }
        >

          {playing ? <FiPause /> : <FiPlay />}

        </button>

      )}

      <div
        className="cinematic-badge"
        aria-hidden="true"
      >
        <span>✦</span>
        SHAKE IT UP.
      </div>

    </div>
  );
}

export default CinematicVideo;
