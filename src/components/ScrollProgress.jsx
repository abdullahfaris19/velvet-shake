
import { useEffect, useState } from 'react';

function ScrollProgress() {

  const [progress, setProgress] = useState(0);

  useEffect(() => {

    function updateProgress() {

      const scrollTop = window.scrollY;

      const scrollHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const percentage =
        scrollHeight > 0
          ? (scrollTop / scrollHeight) * 100
          : 0;

      setProgress(
        Math.min(100, Math.max(0, percentage))
      );

    }

    window.addEventListener('scroll', updateProgress, {
      passive: true
    });

    window.addEventListener('resize', updateProgress);

    updateProgress();

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };

  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">

      <div
        className="scroll-progress-fill"
        style={{
          transform: `scaleX(${progress / 100})`
        }}
      ></div>

    </div>
  );
}

export default ScrollProgress;
