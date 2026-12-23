import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true); // Changed to true for default ON
  const [showSnow, setShowSnow] = useState(true);
  const [isTurning, setIsTurning] = useState(false);
  const [bookState, setBookState] = useState('closed');
  const [audioContextStarted, setAudioContextStarted] = useState(false);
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
      writtenBy: 'Written by Lakhshi Sivakumar',
      quote: 'Christmas is not a date, but a state of heart.',
      author: 'Mary Ellen Chase'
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
    if (bookState === 'closed') {
      setBookState('opening');
      setTimeout(() => {
        setBookState('open');
        setCurrentPage(1); // Open to first page after cover
        
        // Start music when book opens
        startMusic();
      }, 1000);
    }
  };

  const startMusic = () => {
    if (!audioRef.current) {
      // Christmas music - using a reliable source
      audioRef.current = new Audio('https://assets.mixkit.co/music/preview/mixkit-jingle-bells-311.mp3');
      audioRef.current.loop = true;
      audioRef.current.volume = 0.5;
      audioRef.current.preload = 'auto';
      
      // Create audio context for better browser compatibility
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        const audioContext = new AudioContext();
        const source = audioContext.createMediaElementSource(audioRef.current);
        source.connect(audioContext.destination);
      }
    }
    
    // Try to play with user interaction context
    const playPromise = audioRef.current.play();
    
    if (playPromise !== undefined) {
      playPromise.then(() => {
        setIsPlaying(true);
        console.log('Music started automatically');
      }).catch(error => {
        console.log('Auto-play prevented:', error);
        // Show instruction for user interaction
        showAudioInstructions();
      });
    }
  };

  const showAudioInstructions = () => {
    const instruction = document.createElement('div');
    instruction.className = 'audio-permission-help';
    instruction.innerHTML = `
      <h4>🎵 Enable Christmas Music</h4>
      <p>Click the music button below to start Jingle Bells!</p>
      <p><small>Some browsers require user interaction first</small></p>
    `;
    document.body.appendChild(instruction);
    
    setTimeout(() => {
      if (document.body.contains(instruction)) {
        document.body.removeChild(instruction);
      }
    }, 5000);
  };

  const toggleMusic = () => {
    if (!audioRef.current) {
      startMusic();
      return;
    }
    
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(error => {
        console.log('Play failed:', error);
        // Create visible play button
        const playBtn = document.createElement('button');
        playBtn.textContent = '🎵 Click to Play Christmas Music';
        playBtn.style.cssText = `
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          padding: 20px 30px;
          font-size: 1.2rem;
          background: var(--christmas-red);
          color: white;
          border: none;
          border-radius: 20px;
          cursor: pointer;
          z-index: 9999;
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        `;
        playBtn.onclick = () => {
          audioRef.current.play().then(() => {
            setIsPlaying(true);
            document.body.removeChild(playBtn);
          });
        };
        document.body.appendChild(playBtn);
      });
    }
  };

  const toggleSnow = () => {
    setShowSnow(!showSnow);
  };

  const turnPage = (direction) => {
    if (isTurning || bookState !== 'open') return;
    
    setIsTurning(true);
    
    if (direction === 'next' && currentPage < totalPages) {
      setTimeout(() => {
        setCurrentPage(prev => prev + 1);
        setTimeout(() => setIsTurning(false), 500);
      }, 500);
    } else if (direction === 'prev' && currentPage > 1) {
      setTimeout(() => {
        setCurrentPage(prev => prev - 1);
        setTimeout(() => setIsTurning(false), 500);
      }, 500);
    } else {
      setIsTurning(false);
    }
  };

  // Render functions remain the same as before
  const renderPageContent = (page) => {
    switch(page.type) {
      case 'cover':
        return (
          <div className="page-content">
            <div className="cover-front-page">
              <div className="book-title">{page.title}</div>
              <div className="book-year">{page.year}</div>
              <div className="book-subtitle">{page.subtitle}</div>
              <div className="cover-ornament">{page.ornament}</div>
              {bookState === 'closed' && (
                <div className="open-prompt">Click to Open Book</div>
              )}
            </div>
          </div>
        );
        
      case 'family':
        return (
          <div className="page-content">
            <div className="family-page-content">
              <h1 className="family-header">{page.headerText}</h1>
              
              <div className="big-heart-container">
                <div className="big-shine-heart">
                  {page.heartIcon}
                </div>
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
                <div className="quote-text">"{page.quote}"</div>
                <div className="quote-author">— {page.author}</div>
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
        if (bookState === 'closed') {
          openBook();
        }
      } else if (e.key === 'ArrowRight') {
        turnPage('next');
      } else if (e.key === 'ArrowLeft') {
        turnPage('prev');
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [bookState, currentPage, isTurning]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  // Audio status indicator
  const AudioStatus = () => (
    <div className={`audio-status ${isPlaying ? 'playing' : ''}`}>
      <span className="audio-icon">{isPlaying ? '🔊' : '🔇'}</span>
      <span>{isPlaying ? 'Jingle Bells Playing' : 'Music Paused'}</span>
    </div>
  );

  return (
    <div className="app">
      {/* Audio Status */}
      {bookState === 'open' && <AudioStatus />}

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
          className={`book-container ${bookState} ${isTurning ? 'turning' : ''}`}
          onClick={bookState === 'closed' ? openBook : undefined}
        >
          {/* Book Spine */}
          <div className="book-spine">
            <div className="spine-text">Christmas 2026</div>
            <div className="spine-decor">🎄</div>
          </div>
          
          {/* Book Covers */}
          <div className="book-covers">
            <div className="front-cover">
              {bookState === 'closed' && renderPageContent(pages[0])}
            </div>
            <div className="back-cover"></div>
          </div>
          
          {/* Pages when book is open */}
          {bookState === 'open' && (
            <div className="open-book">
              {/* Left Page (previous page) */}
              <div className="left-page">
                {currentPage > 0 && renderPageContent(pages[currentPage - 1])}
              </div>
              
              {/* Right Page (current page) */}
              <div className="right-page">
                {renderPageContent(pages[currentPage])}
              </div>
              
              {/* Page Turning Animation */}
              {isTurning && currentPage < totalPages && (
                <div className="page-turning-animation">
                  <div className="turning-page-front">
                    {renderPageContent(pages[currentPage])}
                  </div>
                  <div className="turning-page-back">
                    {currentPage + 1 <= totalPages && renderPageContent(pages[currentPage + 1])}
                  </div>
                </div>
              )}
              
              {/* Page Corner for turning */}
              <div 
                className="page-corner"
                onClick={(e) => {
                  e.stopPropagation();
                  turnPage('next');
                }}
              >
                <div className="corner-fold"></div>
                <div className="corner-hint">Turn →</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="controls">
        {bookState === 'open' && (
          <>
            <div className="page-controls">
              <button 
                className={`page-btn prev-btn ${currentPage <= 1 || isTurning ? 'disabled' : ''}`}
                onClick={() => turnPage('prev')}
                disabled={currentPage <= 1 || isTurning}
              >
                ← Previous
              </button>
              
              <div className="page-indicator">
                <span className="current">{currentPage}</span>
                <span className="separator">/</span>
                <span className="total">{totalPages}</span>
              </div>
              
              <button 
                className={`page-btn next-btn ${currentPage >= totalPages || isTurning ? 'disabled' : ''}`}
                onClick={() => turnPage('next')}
                disabled={currentPage >= totalPages || isTurning}
              >
                Next →
              </button>
            </div>
            
            <div className="action-controls">
              <button 
                className={`action-btn music-btn ${isPlaying ? 'playing' : ''}`}
                onClick={toggleMusic}
              >
                <span className="btn-icon">{isPlaying ? '🔊' : '🔇'}</span>
                <span className="btn-text">{isPlaying ? 'Music ON' : 'Music OFF'}</span>
              </button>
              
              <button 
                className={`action-btn snow-btn ${showSnow ? 'active' : ''}`}
                onClick={toggleSnow}
              >
                <span className="btn-icon">❄️</span>
                <span className="btn-text">{showSnow ? 'Snow ON' : 'Snow OFF'}</span>
              </button>
              
              <button 
                className="action-btn print-btn"
                onClick={() => window.print()}
              >
                <span className="btn-icon">🖨️</span>
                <span className="btn-text">Print</span>
              </button>
            </div>
          </>
        )}
      </div>

      {/* Instructions */}
      <div className="instructions">
        {bookState === 'closed' ? (
          <div className="open-instructions">
            <p>📖 <strong>Click the book</strong> or press <kbd>Space</kbd> to open</p>
            <p className="music-hint">🎵 Christmas music will play automatically</p>
          </div>
        ) : (
          <div className="reading-instructions">
            <p>
              <kbd>←</kbd> <kbd>→</kbd> Arrow keys to turn pages • 
              Click the <strong>page corner</strong> to turn • 
              <kbd>Space</kbd> to continue
            </p>
          </div>
        )}
      </div>

      {/* Ambient Lighting */}
      <div className="ambient-light"></div>
      <div className="book-shadow"></div>
    </div>
  );
}

export default App;