import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showSnow, setShowSnow] = useState(true);
  const [isTurningPage, setIsTurningPage] = useState(false);
  const [isBookOpen, setIsBookOpen] = useState(false);
  const audioRef = useRef(null);
  
  const totalPages = 7;
  
  const pages = [
    {
      type: 'cover',
      title: 'Our Family\'s Christmas Newsletter',
      year: '2026',
      subtitle: 'A Shine Booklet of Memories & Joy',
      ornament: '🎄'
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
      interviewedBy: 'Interviewed by Lakhshi Sivakumar',
      writtenBy: 'Written by Lakhshi Sivakumar'
    },
    {
      type: 'dhruvan',
      name: 'Dhruvan',
      age: '5 years old',
      photo: 'PXL_20261223_221711407.MP.jpg',
      statement: `I am 5 years old. life is very boring. No one wants to play with me & daddy shouts at me . I hate christmas. It is very boring . we get more candy;s in hollowwn.`,
      signature: 'Done !!'
    },
    {
      type: 'content',
      title: 'A Message from Our Family',
      content: `Dear Family & Friends,

As the snow gently falls and the Christmas lights twinkle, we gather to share the joy and blessings of this wonderful year with you.

2026 has been a year filled with laughter, growth, and cherished moments that we've captured in this special Christmas newsletter.

May this season bring you peace, happiness, and the warmth of family love.`,
      ornament: '🎅'
    },
    {
      type: 'content',
      title: '2026 Family Highlights',
      content: `• Celebrations: Graduations, birthdays, special moments
• Adventures: New places explored across the globe  
• Home: Renovations, garden blooms, cozy evenings
• Growth: New additions and strengthened bonds`,
      ornament: '🌟'
    },
    {
      type: 'content', 
      title: 'Our Christmas Traditions',
      content: `1. Cookie Baking Day
2. Christmas Eve Storytime  
3. Family Ornament Exchange
4. Christmas Morning Breakfast
Each tradition filled with love and memories.`,
      ornament: '🎁'
    },
    {
      type: 'content',
      title: 'Looking Ahead to 2027',
      content: `Our Hopes & Dreams:
• More family gatherings
• New adventures  
• Continued health
• Spreading kindness

With love from,
The Sivakumar Family`,
      ornament: '⭐'
    },
    {
      type: 'back',
      title: 'Merry Christmas & Happy New Year!',
      message: 'May the magic of Christmas fill your heart and home with joy, peace, and love throughout 2027.',
      contact: 'family@sivakumar.com',
      footer: '© 2026 Sivakumar Family Christmas Newsletter'
    }
  ];

  const openBook = () => {
    if (!isBookOpen) {
      setIsBookOpen(true);
      setCurrentPage(1);
      
      // Start music
      if (!audioRef.current) {
        audioRef.current = new Audio('https://assets.mixkit.co/music/preview/mixkit-jingle-bells-311.mp3');
        audioRef.current.loop = true;
        audioRef.current.volume = 0.5;
        
        // Try to play
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(() => {
          // If auto-play is blocked, wait for user interaction
          console.log('Auto-play blocked, will play on button click');
        });
      }
    } else {
      handleNextPage();
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages && !isTurningPage && isBookOpen) {
      setIsTurningPage(true);
      setTimeout(() => {
        setCurrentPage(prev => prev + 1);
        setTimeout(() => setIsTurningPage(false), 300);
      }, 300);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1 && !isTurningPage && isBookOpen) {
      setIsTurningPage(true);
      setTimeout(() => {
        setCurrentPage(prev => prev - 1);
        setTimeout(() => setIsTurningPage(false), 300);
      }, 300);
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio('https://assets.mixkit.co/music/preview/mixkit-jingle-bells-311.mp3');
      audioRef.current.loop = true;
      audioRef.current.volume = 0.5;
    }
    
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        alert('Click the music button again to start Christmas music!');
      });
    }
  };

  const toggleSnow = () => {
    setShowSnow(!showSnow);
  };

  const renderPage = (page) => {
    switch(page.type) {
      case 'cover':
        return (
          <div className="page-content">
            <div className="cover-front-page">
              <div className="book-title">{page.title}</div>
              <div className="book-year">{page.year}</div>
              <div className="book-subtitle">{page.subtitle}</div>
              <div className="cover-ornament">{page.ornament}</div>
              {!isBookOpen && (
                <div className="open-prompt">Click to Open Book</div>
              )}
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
                  {page.familyList.split('\n').map((line, i) => (
                    <p key={i} className="family-member">{line}</p>
                  ))}
                </div>
                <div className="small-heart">{page.smallHeart}</div>
              </div>
              
              <div className="author-credits">
                <div className="credit-line">
                  <span className="credit-type">Interviewed by</span>
                  <span className="credit-name">{page.interviewedBy}</span>
                </div>
                
                <div className="credit-line">
                  <span className="credit-type">Written by</span>
                  <span className="credit-name">{page.writtenBy}</span>
                </div>
              </div>
              
              <div className="christmas-quote">
                <div className="quote-text">"Christmas is not a date, but a state of heart."</div>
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
                  <div className="photo-placeholder">
                    <div className="photo-icon">📸</div>
                    <div className="photo-label">{page.photo}</div>
                    <div className="photo-instruction">Add photo from downloads folder</div>
                  </div>
                </div>
                <div className="photo-caption">PXL_20261223_221711407.MP.jpg</div>
              </div>
              
              <div className="dhruvan-name-container">
                <h2 className="shine-name">{page.name}</h2>
                <div className="dhruvan-age">{page.age}</div>
              </div>
              
              <div className="dhruvan-statement">
                <div className="statement-text">
                  {page.statement.split(' . ').map((sentence, i) => (
                    <p key={i} className="sentence">
                      {sentence.trim()}
                      {i < page.statement.split(' . ').length - 1 ? ' .' : ''}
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
        
      case 'content':
        return (
          <div className="page-content">
            <div className="content-page-inner">
              <h2 className="content-title">{page.title}</h2>
              
              <div className="text-content">
                {page.content.split('\n').map((line, i) => (
                  <p key={i} className="content-line">{line}</p>
                ))}
              </div>
              
              <div className="page-decoration">{page.ornament}</div>
            </div>
          </div>
        );
        
      case 'back':
        return (
          <div className="page-content">
            <div className="back-cover-inner">
              <h2 className="closing-headline">{page.title}</h2>
              
              <div className="final-message">
                <p>{page.message}</p>
              </div>
              
              <div className="contact-details">
                <p>{page.contact}</p>
              </div>
              
              <div className="copyright-footer">
                <p>{page.footer}</p>
              </div>
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        if (!isBookOpen) {
          openBook();
        } else {
          handleNextPage();
        }
      } else if (e.key === 'ArrowRight') {
        handleNextPage();
      } else if (e.key === 'ArrowLeft') {
        handlePrevPage();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isBookOpen, currentPage, isTurningPage]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  return (
    <div className="app">
      {/* Snow Background */}
      {showSnow && (
        <div className="snow-background">
          {Array.from({ length: 25 }).map((_, i) => (
            <div 
              key={i}
              className="snow-particle"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            >
              ❄️
            </div>
          ))}
        </div>
      )}

      {/* Bookshelf Environment */}
      <div className="bookshelf">
        <div className="shelf"></div>
      </div>

      {/* The Book */}
      <div className="book-environment">
        <div 
          className={`book-container ${isBookOpen ? 'open' : 'closed'} ${isTurningPage ? 'turning' : ''}`}
          onClick={openBook}
        >
          {/* Book Spine */}
          <div className="book-spine">
            <div className="spine-text">Christmas 2026</div>
            <div className="spine-decoration">🎄</div>
          </div>
          
          {/* Book Cover - Front */}
          <div className="book-cover">
            <div className="cover-front">
              {!isBookOpen && renderPage(pages[0])}
            </div>
            
            {/* Book Pages Container */}
            <div className="pages-container">
              {/* Current Page */}
              <div className="current-page">
                {isBookOpen && currentPage > 0 && renderPage(pages[currentPage])}
              </div>
              
              {/* Page Corner for Turning */}
              <div 
                className={`page-corner ${isBookOpen ? 'visible' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleNextPage();
                }}
              >
                <div className="corner-fold"></div>
                <div className="corner-text">Turn →</div>
              </div>
            </div>
            
            {/* Book Cover - Back */}
            <div className="cover-back"></div>
          </div>
        </div>
      </div>

      {/* Controls - Only show when book is open */}
      {isBookOpen && (
        <>
          <div className="navigation-controls">
            <button 
              className={`nav-button prev ${currentPage <= 1 ? 'disabled' : ''}`}
              onClick={handlePrevPage}
              disabled={currentPage <= 1 || isTurningPage}
            >
              ← Previous Page
            </button>
            
            <div className="page-counter">
              <span className="current">{currentPage}</span>
              <span className="separator">/</span>
              <span className="total">{totalPages}</span>
            </div>
            
            <button 
              className={`nav-button next ${currentPage >= totalPages ? 'disabled' : ''}`}
              onClick={handleNextPage}
              disabled={currentPage >= totalPages || isTurningPage}
            >
              Next Page →
            </button>
          </div>

          <div className="action-controls">
            <button 
              className={`action-btn music ${isPlaying ? 'playing' : ''}`}
              onClick={toggleMusic}
            >
              <span className="btn-icon">🎵</span>
              <span className="btn-text">{isPlaying ? 'Music On' : 'Music Off'}</span>
            </button>
            
            <button 
              className={`action-btn snow ${showSnow ? 'active' : ''}`}
              onClick={toggleSnow}
            >
              <span className="btn-icon">❄️</span>
              <span className="btn-text">{showSnow ? 'Snow On' : 'Snow Off'}</span>
            </button>
            
            <button 
              className="action-btn print"
              onClick={() => window.print()}
            >
              <span className="btn-icon">🖨️</span>
              <span className="btn-text">Print</span>
            </button>
          </div>
        </>
      )}

      {/* Instructions */}
      <div className="user-instructions">
        {!isBookOpen ? (
          <div className="open-instruction">
            <p className="instruction-text">📖 <strong>Click the book</strong> or press <kbd>Space</kbd> to open</p>
          </div>
        ) : (
          <div className="reading-instruction">
            <p className="instruction-text">
              <kbd>←</kbd> <kbd>→</kbd> to navigate • <kbd>Space</kbd> to turn page • Click corner to turn
            </p>
          </div>
        )}
      </div>

      {/* Ambient Elements */}
      <div className="ambient-elements">
        <div className="shelf"></div>
        <div className="shadow"></div>
      </div>
    </div>
  );
}

export default App;