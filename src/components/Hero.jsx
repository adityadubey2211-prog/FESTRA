import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HERO_SLIDES, TRAIL_IMAGES } from '../data/festivalData';
import './Hero.css';

const TRAIL_COOLDOWN_MS = 120;
const TRAIL_LIFETIME_MS = 900;
const TRAIL_MIN_DISTANCE = 58;
const MAX_TRAIL_ITEMS = 7;

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [trails, setTrails] = useState([]);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [isTouch, setIsTouch] = useState(false);

  const heroRef = useRef(null);
  const lastSpawnRef = useRef(0);
  const lastPosRef = useRef({ x: 0, y: 0 });
  const trailIdRef = useRef(0);
  const lastImageIdxRef = useRef(-1);

  useEffect(() => {
    const touchCapable =
      window.matchMedia('(hover: none)').matches ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.innerWidth < 768;
    setIsTouch(touchCapable);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  const pickRandomImage = useCallback(() => {
    let idx = Math.floor(Math.random() * TRAIL_IMAGES.length);
    if (idx === lastImageIdxRef.current) {
      idx = (idx + 1) % TRAIL_IMAGES.length;
    }
    lastImageIdxRef.current = idx;
    return TRAIL_IMAGES[idx];
  }, []);

  const handleMouseMove = useCallback(
    (e) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const normX = (x / rect.width - 0.5) * 2;
      const normY = (y / rect.height - 0.5) * 2;
      setParallax({ x: normX * -10, y: normY * -8 });

      if (isTouch) return;

      const now = performance.now();
      const dist = Math.hypot(x - lastPosRef.current.x, y - lastPosRef.current.y);

      if (now - lastSpawnRef.current < TRAIL_COOLDOWN_MS || dist < TRAIL_MIN_DISTANCE) {
        return;
      }

      lastSpawnRef.current = now;
      lastPosRef.current = { x, y };

      const id = ++trailIdRef.current;
      const item = {
        id,
        x,
        y,
        src: pickRandomImage(),
        rotate: (Math.random() - 0.5) * 16,
        scale: 0.9 + Math.random() * 0.18,
      };

      setTrails((prev) => {
        const next = [...prev, item];
        return next.length > MAX_TRAIL_ITEMS ? next.slice(next.length - MAX_TRAIL_ITEMS) : next;
      });

      setTimeout(() => {
        setTrails((prev) => prev.filter((t) => t.id !== id));
      }, TRAIL_LIFETIME_MS);
    },
    [isTouch, pickRandomImage]
  );

  const handleMouseLeave = useCallback(() => {
    setParallax({ x: 0, y: 0 });
  }, []);

  const current = HERO_SLIDES[activeSlide];

  return (
    <section
      id="home"
      ref={heroRef}
      className="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {!isTouch && (
        <div className="hero__trail-layer" aria-hidden="true">
          <AnimatePresence>
            {trails.map((item) => (
              <motion.div
                key={item.id}
                className="hero__trail-card"
                style={{ left: item.x, top: item.y }}
                initial={{ opacity: 0, scale: 0.6, rotate: item.rotate - 6, x: '-50%', y: '-50%' }}
                animate={{ opacity: 0.72, scale: item.scale, rotate: item.rotate, x: '-50%', y: '-50%' }}
                exit={{ opacity: 0, scale: 0.75, rotate: item.rotate + 4, y: '-42%' }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              >
                <img src={item.src} alt="" loading="eager" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      <div className="container hero__grid">
        <div className="hero__content">
          <div className="eyebrow">Festival Operations Intelligence</div>

          <h1 className="hero__title">
            When <span className="hero__title--lime">Chaos</span> Hits,
            <br />
            The Festival Goes On.
          </h1>

          <p className="hero__description">
            One platform to plan, manage, and rescue your college festival when unexpected
            disruptions strike.
          </p>

          <div className="hero__actions">
            <a href="#simulator" className="btn-primary">
              Explore Dashboard
              <ArrowRight size={15} />
            </a>
            <a href="#how-it-works" className="btn-secondary">
              See How It Works
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <motion.div
            className="hero__frame"
            animate={{ x: parallax.x, y: parallax.y }}
            transition={{ type: 'spring', stiffness: 120, damping: 24 }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={current.image}
                alt={current.title}
                className="hero__image"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
              />
            </AnimatePresence>

            <div className="hero__image-scrim" />

            <div className="hero__info-card">
              <div className="hero__card-top">
                <span className="hero__card-tag">{current.tag}</span>
                <span className={`hero__card-status hero__card-status--${current.accent}`}>
                  {current.status}
                </span>
              </div>
              <h3 className="hero__card-title">{current.title}</h3>
              <p className="hero__card-meta">{current.meta}</p>
            </div>
          </motion.div>

          <div className="hero__carousel-controls" role="group" aria-label="Festival scenes">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                aria-pressed={idx === activeSlide}
                aria-label={`Slide ${idx + 1}: ${slide.title}`}
                className={`hero__dot ${idx === activeSlide ? 'hero__dot--active' : ''}`}
                onClick={() => setActiveSlide(idx)}
              />
            ))}
            <span className="hero__slide-count">
              0{activeSlide + 1} / 0{HERO_SLIDES.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
