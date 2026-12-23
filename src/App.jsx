import React, { useCallback, useEffect, useRef, useState } from 'react';
import './App.css';
import { createChristmasMusic } from './music';

const AUTHOR = 'Lakhshi Sivakumar';
const PHOTO = 'PXL_20261223_221711407.MP.jpg';

const familyMembers = [
  { icon: '🐔', name: 'Chickens', detail: 'our beloved pets' },
  { icon: '👦', name: 'Dhruvan', detail: 'my little brother' },
  { icon: '👧', name: 'Lakhshi', detail: 'the eldest child' },
  { icon: '👩', name: 'Sankari', detail: 'my mother' },
  { icon: '👨', name: 'Sivakumar', detail: 'my dad' },
];

const SNOWFLAKES = Array.from({ length: 32 }, (_, index) => ({
  id: index,
  left: `${Math.random() * 100}%`,
  size: `${0.65 + Math.random() * 1.1}rem`,
  drift: `${-50 + Math.random() * 100}px`,
  delay: `${Math.random() * 10}s`,
  duration: `${7 + Math.random() * 8}s`,
}));

function CoverContent() {
  return (
    <div className="cover-copy">
      <div className="cover-ornament" aria-hidden="true">🎄</div>
      <p className="cover-kicker">The Sivakumar Family presents</p>
      <h1>
        Our Family&apos;s Christmas
        <span>Newsletter</span>
      </h1>
      <div className="cover-year">2026</div>
      <p className="cover-subtitle">A little book of memories, laughter &amp; joy</p>
      <div className="cover-credits" aria-label="Newsletter credits">
        <div>
          <span>Interviewed by</span>
          <strong>{AUTHOR}</strong>
        </div>
        <div>
          <span>Written by</span>
          <strong>{AUTHOR}</strong>
        </div>
      </div>
    </div>
  );
}

function FamilyContent() {
  return (
    <div className="family-content">
      <header className="page-heading">
        <span className="heading-ornament" aria-hidden="true">✦</span>
        <p className="page-eyebrow">Our story</p>
        <h2>About Our Family</h2>
        <p className="page-intro">
          Five people, a few feathered friends, and a home full of love.
        </p>
      </header>

      <div className="family-heart" aria-hidden="true">💖</div>

      <ul className="family-list">
        {familyMembers.map((member) => (
          <li key={member.name}>
            <span className="member-icon" aria-hidden="true">{member.icon}</span>
            <span>
              <strong>{member.name}</strong>
              <small>{member.detail}</small>
            </span>
          </li>
        ))}
      </ul>

      <blockquote>
        <p>&ldquo;Christmas is not a date, but a state of heart.&rdquo;</p>
        <cite>— Mary Ellen Chase</cite>
      </blockquote>
    </div>
  );
}

function DhruvanPhoto() {
  const [failed, setFailed] = useState(false);
  const photoUrl = `${import.meta.env.BASE_URL}photos/${PHOTO}`;

  if (failed) {
    return (
      <div className="photo-placeholder">
        <span aria-hidden="true">📸</span>
        <small>Dhruvan&apos;s photo</small>
      </div>
    );
  }

  return (
    <img
      src={photoUrl}
      alt="Dhruvan"
      onError={() => setFailed(true)}
    />
  );
}

function DhruvanContent() {
  return (
    <div className="dhruvan-content">
      <header className="page-heading dhruvan-heading">
        <p className="page-eyebrow">The little interview</p>
        <h2>Dhruvan Speaks</h2>
        <span className="age-badge">5 years old</span>
      </header>

      <figure className="portrait">
        <div className="portrait-frame">
          <DhruvanPhoto />
        </div>
        <figcaption>Dhruvan · Christmas 2026</figcaption>
      </figure>

      <div className="interview-card">
        <span className="quote-mark" aria-hidden="true">“</span>
        <p>I am 5 years old. Life is very boring.</p>
        <p>No one wants to play with me, and Daddy shouts at me.</p>
        <p>I hate Christmas. It is very boring.</p>
        <p>We get more candy at Halloween!</p>
      </div>

      <footer className="signature">
        <span>That&apos;s all from me</span>
        <strong>Done!!</strong>
      </footer>
    </div>
  );
}

function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={{
            left: flake.left,
            '--flake-size': flake.size,
            '--drift': flake.drift,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [mobilePage, setMobilePage] = useState('family');
  const [isPlaying, setIsPlaying] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [showSnow, setShowSnow] = useState(true);
  const musicRef = useRef(null);

  const startMusic = useCallback(async () => {
    if (!musicRef.current) {
      musicRef.current = createChristmasMusic();
    }

    const started = await musicRef.current.play();
    setIsPlaying(started && musicRef.current.isPlaying());
    return started;
  }, []);

  const openBook = useCallback(() => {
    if (isOpen) return;
    setMobilePage('family');
    setIsOpen(true);
    if (musicEnabled) startMusic();
  }, [isOpen, musicEnabled, startMusic]);

  const closeBook = useCallback(() => {
    setIsOpen(false);
  }, []);

  const navigateNext = useCallback(() => {
    if (!isOpen) {
      openBook();
      return;
    }

    setMobilePage('dhruvan');
  }, [isOpen, openBook]);

  const navigatePrevious = useCallback(() => {
    if (!isOpen) return;

    if (mobilePage === 'dhruvan') {
      setMobilePage('family');
      return;
    }

    closeBook();
  }, [isOpen, mobilePage, closeBook]);

  const toggleMusic = async () => {
    if (isPlaying) {
      musicRef.current?.pause();
      setMusicEnabled(false);
      setIsPlaying(false);
      return;
    }

    setMusicEnabled(true);
    await startMusic();
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.repeat) return;

      const target = event.target;
      const isTyping =
        target instanceof HTMLElement &&
        target.closest('input, textarea, select, [contenteditable="true"]');
      const isButton =
        target instanceof HTMLElement && target.closest('button, a');

      if (isTyping) return;

      if (event.key === 'Escape' && isOpen) {
        closeBook();
      } else if (!isOpen && (event.key === ' ' || event.key === 'Enter') && !isButton) {
        event.preventDefault();
        openBook();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        navigateNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        navigatePrevious();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isOpen,
    openBook,
    closeBook,
    navigateNext,
    navigatePrevious,
  ]);

  useEffect(() => {
    return () => musicRef.current?.dispose();
  }, []);

  return (
    <div className={`newsletter ${isOpen ? 'is-open' : ''}`}>
      {showSnow && <Snowfall />}

      <header className={`toolbar ${isOpen ? 'is-visible' : ''}`}>
        <div className="toolbar-brand">
          <span aria-hidden="true">✦</span>
          Christmas 2026
        </div>
        <div className="toolbar-actions">
          <button type="button" onClick={() => setShowSnow((value) => !value)}>
            {showSnow ? '❄ Snow on' : '❄ Snow off'}
          </button>
          <button type="button" onClick={toggleMusic}>
            {isPlaying ? '♫ Music on' : '♫ Music off'}
          </button>
          <button type="button" onClick={() => window.print()}>
            Print
          </button>
          <button type="button" className="close-button" onClick={closeBook}>
            Close cover
          </button>
        </div>
      </header>

      <main className="book-stage">
        <div className="book-spread" aria-hidden={!isOpen}>
          <article
            className={`newsletter-page family-page ${
              mobilePage === 'family' ? 'is-mobile-active is-current' : ''
            }`}
            aria-current={mobilePage === 'family' ? 'page' : undefined}
            onClick={() => setMobilePage('family')}
          >
            <FamilyContent />
            <span className="folio">01</span>
          </article>

          <article
            className={`newsletter-page dhruvan-page ${
              mobilePage === 'dhruvan' ? 'is-mobile-active is-current' : ''
            }`}
            aria-current={mobilePage === 'dhruvan' ? 'page' : undefined}
            onClick={() => setMobilePage('dhruvan')}
          >
            <DhruvanContent />
            <span className="folio">02</span>
          </article>
        </div>

        <section
          className="cover"
          role="button"
          tabIndex={isOpen ? -1 : 0}
          aria-label="Open our family's Christmas newsletter"
          aria-hidden={isOpen}
          onClick={openBook}
        >
          <CoverContent />
          <span className="open-invitation">
            Open our newsletter <span aria-hidden="true">→</span>
          </span>
        </section>
      </main>

      {isOpen && (
        <nav className="mobile-page-nav" aria-label="Newsletter pages">
          <button
            type="button"
            className={mobilePage === 'family' ? 'is-active' : ''}
            onClick={() => setMobilePage('family')}
          >
            Our family
          </button>
          <button
            type="button"
            className={mobilePage === 'dhruvan' ? 'is-active' : ''}
            onClick={() => setMobilePage('dhruvan')}
          >
            Dhruvan
          </button>
        </nav>
      )}

      <p className={`screen-hint ${isOpen ? 'is-open' : ''}`}>
        {isOpen
          ? '← → navigate · Esc to close'
          : 'Click the cover or press Space to open'}
      </p>

      {/* Exactly three printed pages: the cover, family, and Dhruvan. */}
      <div className="print-only" aria-hidden="true">
        <section className="print-page print-cover">
          <CoverContent />
        </section>
        <section className="print-page print-family">
          <FamilyContent />
        </section>
        <section className="print-page print-dhruvan">
          <DhruvanContent />
        </section>
      </div>
    </div>
  );
}

export default App;