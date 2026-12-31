import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { prints } from '@/data/prints';
const slides = [prints[0], prints[1], prints[2]];
export function Hero({ browse }: { browse: () => void }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPlaying(!motion.matches);
    update();
    motion.addEventListener('change', update);
    return () => motion.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setIndex((index + 1) % slides.length), 5000);
    return () => window.clearTimeout(timer);
  }, [playing, index]);
  return (
    <section className="hero">
      <div className="copy">
        <span className="eyebrow">Hand block printed in Rajasthan</span>
        <h1>
          Rajasthan, <br />
          <em>in every fold.</em>
        </h1>
        <p>Discover soft cotton bedsheets with hand‑printed motifs from Jaipur, Bagru and Sanganer.</p>
        <a className="button" href="#collection" onClick={browse}>
          Explore collection <ArrowRight size={19} />
        </a>
      </div>
      <div className="scene">
        {slides.map((slide, i) => (
          <img
            key={slide.id}
            src={i === 0 ? '/prints/hero.webp' : slide.image}
            alt={slide.tone + ' bedsheet'}
            aria-hidden={index !== i}
            fetchPriority={i === 0 ? 'high' : 'low'}
          />
        ))}
        <div className="controls">
          <button
            aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
            onClick={() => setPlaying(!playing)}
          >
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button
            aria-label="Previous featured print"
            onClick={() => setIndex((index + slides.length - 1) % slides.length)}
          >
            <ChevronLeft />
          </button>
          <span aria-live={playing ? 'off' : 'polite'}>
            0{index + 1} <i /> 03
          </span>
          <button aria-label="Next featured print" onClick={() => setIndex((index + 1) % slides.length)}>
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
