import React, { useCallback, useEffect, useRef, useState } from 'react';
import './App.css';
import { createChristmasMusic } from './music';

const pages = [
  {
    type: 'cover',
    title: "Our Family's Christmas Newsletter",
    year: '2026',
    subtitle: 'A Shine Booklet of Memories & Joy',
    ornament: '🎄',
  },
  {
    type: 'title',
    heading: "Our Family's Christmas Newsletter",
    year: '2026',
    subtitle: 'A Shine Booklet of Memories & Joy',
    ornament: '🎄',
    interviewedBy: 'Lakhshi Sivakumar',
    writtenBy: 'Lakhshi Sivakumar',
  },
  {
    type: 'family',
    headerText: 'Family',
    heartIcon: '💖',
    familyList: `Our family includes:
• Chichkens (our pet)
• Dhruvan (my little brother)
• Lakhshi (me, the eldest child)
• Sankari (my mother)
• Sivakumar (my dad)`,
    smallHeart: '💕',
  },
  {
    type: 'dhruvan',
    name: 'Dhruvan',
    age: '5 years old',
    photo: 'PXL_20261223_221711407.MP.jpg',
    statement: `I am 5 years old. life is very boring. No one wants to play with me & daddy shouts at me . I hate christmas. It is very boring . we get more candy;s in hollowwn.`,
    signature: 'Done !!',
  },
];

const FLIP_DURATION_MS = 760;

// Generated once per page load so a re-render never makes the snow jump.
const SNOWFLAKES = Array.from({ length: 28 }, (_, index) => ({
  id: index,
  left: `${Math.random() * 100}%`,
  size: `${0.7 + Math.random() * 1.1}rem`,
  drift: `${-40 + Math.random() * 80}px`,
  delay: `${Math.random() * 8}s`,
  duration: `${6 + Math.random() * 7}s`,
}));

const TOTAL_PAGES = pages.length - 1;

function Endpaper() {
  return (
    <div className="endpaper">
      <div className="endpaper-frame">
        <span className="endpaper-star">✦</span>
        <div className="endpaper-monogram">S</div>
        <div className="endpaper-title">The Sivakumar Family</div>
        <div className="endpaper-subtitle">Christmas 2026</div>
        <span className="endpaper-star">✦</span>
      </div>
    </div>
  );
}

function DhruvanPhoto({ photo }) {
  const [failed, setFailed] = useState(false);
  const photoUrl = `${import.meta.env.BASE_URL}photos/${photo}`;

  if (failed) {
    return (
      <div className="photo-placeholder">
        <div className="photo-icon">📸</div>
        <div className="photo-label">{photo}</div>
      </div>
    );
  }

  return (
    <img
      className="dhruvan-photo"
      src={photoUrl}
      alt="Dhruvan"
      onError={() => setFailed(true)}
    />
  );
}

function renderPage(page) {
  switch (page.type) {
    case 'cover':
      return (
        <div className="page-content">
          <div className="cover-front-page">
            <div className="cover-ornament">{page.ornament}</div>
            <div className="book-title">{page.title}</div>
            <div className="book-year">{page.year}</div>
            <div className="book-subtitle">{page.subtitle}</div>
            <div className="open-prompt">Click the cover to open</div>
          </div>
        </div>
      );

    case 'title':
      return (
        <div className="page-content">
          <div className="title-page-inner">
            <div className="title-ornament">{page.ornament}</div>
            <h1 className="title-heading">{page.heading}</h1>
            <div className="title-year">{page.year}</div>
            <div className="title-subtitle">{page.subtitle}</div>

            <div className="title-credits">
              <div className="title-credit-line">
                <span className="title-credit-label">Interviewed by</span>
                <span className="title-credit-name">{page.interviewedBy}</span>
              </div>
              <div className="title-credit-line">
                <span className="title-credit-label">Written by</span>
                <span className="title-credit-name">{page.writtenBy}</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'family':
      return (
        <div className="page-content">
          <div className="header-page-content">
            <h1 className="family-header">{page.headerText}</h1>

            <div className="big-heart-container">
              <div className="big-shine-heart">{page.heartIcon}</div>
              <div className="heart-glow"></div>
            </div>

            <div className="family-list-container">
              <div className="family-list">
                {page.familyList.split('\n').map((line, index) => (
                  <p key={index} className="family-member">
                    {line}
                  </p>
                ))}
              </div>
              <div className="small-heart">{page.smallHeart}</div>
            </div>

            <div className="christmas-quote">
              <div className="quote-text">
                &ldquo;Christmas is not a date, but a state of heart.&rdquo;
              </div>
              <div className="quote-author">— Mary Ellen Chase</div>
            </div>
          </div>
        </div>
      );

    case 'dhruvan':
      return (
        <div className="page-content">
          <div className="dhruvan-page-content">
            <div className="dhruvan-photo-container">
              <div className="photo-frame">
                <DhruvanPhoto photo={page.photo} />
              </div>
              <div className="photo-caption">Dhruvan, Christmas 2026</div>
            </div>

            <div className="dhruvan-name-container">
              <h2 className="shine-name">{page.name}</h2>
              <div className="dhruvan-age">{page.age}</div>
            </div>

            <div className="dhruvan-statement">
              <div className="statement-text">
                {page.statement.split(' . ').map((sentence, index, all) => (
                  <p key={index} className="sentence">
                    {sentence.trim()}
                    {index < all.length - 1 ? ' .' : ''}
                  </p>
                ))}
              </div>
            </div>

            <div className="dhruvan-signature">
              <div className="signature-line"></div>
              <div className="signature-text">{page.signature}</div>
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
}

function App() {
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [pageIndex, setPageIndex] = useState(1);
  const [flip, setFlip] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [showSnow, setShowSnow] = useState(true);
  const musicRef = useRef(null);
  const flipTimerRef = useRef(null);

  const startMusic = useCallback(async () => {
    if (!musicRef.current) {
      musicRef.current = createChristmasMusic();
    }

    const started = await musicRef.current.play();
    setIsPlaying(started && musicRef.current.isPlaying());
    return started;
  }, []);

  const openBook = useCallback(() => {
    if (isBookOpen) return;

    setIsBookOpen(true);
    setPageIndex(1);

    if (musicEnabled) {
      startMusic();
    }
  }, [isBookOpen, musicEnabled, startMusic]);

  const closeBook = useCallback(() => {
    if (!isBookOpen || flip) return;

    setIsBookOpen(false);
    setPageIndex(1);
  }, [isBookOpen, flip]);

  const handleNextPage = useCallback(() => {
    if (!isBookOpen || flip || pageIndex >= TOTAL_PAGES) return;

    setFlip({ direction: 'next', contentIndex: pageIndex });
    flipTimerRef.current = window.setTimeout(() => {
      setPageIndex((current) => current + 1);
      setFlip(null);
    }, FLIP_DURATION_MS);
  }, [isBookOpen, flip, pageIndex]);

  const handlePrevPage = useCallback(() => {
    if (!isBookOpen || flip || pageIndex <= 1) return;

    setFlip({ direction: 'prev', contentIndex: pageIndex - 1 });
    flipTimerRef.current = window.setTimeout(() => {
      setPageIndex((current) => current - 1);
      setFlip(null);
    }, FLIP_DURATION_MS);
  }, [isBookOpen, flip, pageIndex]);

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
      if (event.target instanceof HTMLButtonElement && event.key !== 'Escape') {
        return;
      }

      if (event.key === 'Escape' && isBookOpen) {
        closeBook();
      } else if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        if (isBookOpen) {
          handleNextPage();
        } else {
          openBook();
        }
      } else if (event.key === 'ArrowRight') {
        handleNextPage();
      } else if (event.key === 'ArrowLeft') {
        handlePrevPage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isBookOpen, openBook, closeBook, handleNextPage, handlePrevPage]);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) {
        window.clearTimeout(flipTimerRef.current);
      }
      musicRef.current?.dispose();
    };
  }, []);

  // While a page is in the air, the still pages underneath already show
  // what will be revealed when the flip finishes.
  const leftPageIndex =
    flip?.direction === 'prev' ? pageIndex - 2 : pageIndex - 1;
  const rightPageIndex =
    flip?.direction === 'next' ? pageIndex + 1 : pageIndex;

  const leftContent =
    leftPageIndex < 1 ? <Endpaper /> : renderPage(pages[leftPageIndex]);
  const rightContent = renderPage(pages[rightPageIndex]);

  return (
    <div className="app">
      {showSnow && (
        <div className="snow-background" aria-hidden="true">
          {SNOWFLAKES.map((flake) => (
            <span
              key={flake.id}
              className="snow-particle"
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
      )}

      <div className="book-stage">
        <div className="bookshelf" aria-hidden="true">
          <div className="shelf"></div>
        </div>
        <div className="book-shadow" aria-hidden="true"></div>

        <div
          className={`book ${isBookOpen ? 'is-open' : 'is-closed'} ${
            flip ? 'is-flipping' : ''
          }`}
          onClick={() => {
            if (!isBookOpen) openBook();
          }}
        >
          <div className="book-back" aria-hidden="true"></div>
          <div className="pages-edge" aria-hidden="true"></div>

          {/* The right-hand page sits still while a sheet turns above it. */}
          <div className="page page-right">
            <div className="page-inner">{rightContent}</div>
          </div>

          {/* The back of the front cover is the left-hand page. */}
          <div className="front-cover">
            <div className="cover-face cover-front">
              {renderPage(pages[0])}
            </div>
            <div className="cover-face cover-back">
              <div className="page-inner">{leftContent}</div>
            </div>
          </div>

          {/* A single sheet that physically turns around the spine. */}
          {flip && (
            <div className={`flipper flipper-${flip.direction}`}>
              <div className="flipper-face flipper-front">
                <div className="page-inner">
                  {renderPage(pages[flip.contentIndex])}
                </div>
              </div>
              <div className="flipper-face flipper-back">
                <div className="page-inner">
                  {renderPage(pages[flip.contentIndex])}
                </div>
              </div>
            </div>
          )}

          {isBookOpen && !flip && pageIndex < TOTAL_PAGES && (
            <button
              type="button"
              className="page-corner"
              onClick={(event) => {
                event.stopPropagation();
                handleNextPage();
              }}
              aria-label="Turn to next page"
            >
              <span className="corner-fold" aria-hidden="true"></span>
              <span className="corner-text">Turn →</span>
            </button>
          )}
        </div>
      </div>

      <div
        className={`navigation-controls ${isBookOpen ? 'is-visible' : ''}`}
        aria-hidden={!isBookOpen}
      >
        <button
          type="button"
          className={`nav-button prev ${pageIndex <= 1 ? 'disabled' : ''}`}
          onClick={handlePrevPage}
          disabled={pageIndex <= 1 || Boolean(flip)}
        >
          ← Previous Page
        </button>

        <div className="page-counter" aria-live="polite">
          <span className="current">{pageIndex}</span>
          <span className="separator">/</span>
          <span className="total">{TOTAL_PAGES}</span>
        </div>

        <button
          type="button"
          className={`nav-button next ${
            pageIndex >= TOTAL_PAGES ? 'disabled' : ''
          }`}
          onClick={handleNextPage}
          disabled={pageIndex >= TOTAL_PAGES || Boolean(flip)}
        >
          Next Page →
        </button>
      </div>

      <div
        className={`action-controls ${isBookOpen ? 'is-visible' : ''}`}
        aria-hidden={!isBookOpen}
      >
        <button
          type="button"
          className={`action-btn music ${isPlaying ? 'is-playing' : ''}`}
          onClick={toggleMusic}
        >
          <span className="btn-icon">🎵</span>
          <span className="btn-text">
            {isPlaying ? 'Music On' : 'Music Off'}
          </span>
        </button>

        <button
          type="button"
          className={`action-btn snow ${showSnow ? 'is-active' : ''}`}
          onClick={() => setShowSnow((current) => !current)}
        >
          <span className="btn-icon">❄️</span>
          <span className="btn-text">{showSnow ? 'Snow On' : 'Snow Off'}</span>
        </button>

        <button
          type="button"
          className="action-btn print"
          onClick={() => window.print()}
        >
          <span className="btn-icon">🖨️</span>
          <span className="btn-text">Print</span>
        </button>

        <button
          type="button"
          className="action-btn close"
          onClick={closeBook}
          disabled={Boolean(flip)}
        >
          <span className="btn-icon">📕</span>
          <span className="btn-text">Close Book</span>
        </button>
      </div>

      <div className="user-instructions">
        {!isBookOpen ? (
          <p className="instruction-text open-instruction">
            📖 <strong>Click the book</strong> or press <kbd>Space</kbd> to open
          </p>
        ) : (
          <p className="instruction-text reading-instruction">
            <kbd>←</kbd> <kbd>→</kbd> to turn pages • <kbd>Space</kbd> for next
            • Click the page corner • <kbd>Esc</kbd> to close
          </p>
        )}
      </div>

      {/* A clean, complete version of the booklet for the Print button. */}
      <div className="print-only" aria-hidden="true">
        {pages.map((page, index) => (
          <section className="print-page" key={index}>
            {renderPage(page)}
          </section>
        ))}
      </div>
    </div>
  );
}

export default App;