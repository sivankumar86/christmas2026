import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showSnow, setShowSnow] = useState(true);
  const [isTurning, setIsTurning] = useState(false);
  const audioRef = useRef(null);
  
  const totalPages = 6; // Cover + 5 content pages
  
  const pages = [
    {
      type: 'cover',
      title: 'Our Family\'s Christmas Newsletter',
      year: '2026',
      subtitle: 'A Shine Booklet of Memories & Joy'
    },
    {
      type: 'header',
      title: 'Our Family\'s Christmas Newsletter 2026',
      interviewedBy: 'Interviewed by Lakhshi Sivakumar',
      writtenBy: 'Written by Lakhshi Sivakumar',
      quote: 'Christmas is not a date, but a state of heart.'
    },
    {
      type: 'content',
      title: 'A Message from Our Family',
      content: `Dear Family & Friends,

As the snow gently falls and the Christmas lights twinkle, we gather to share the joy and blessings of this wonderful year with you.

2026 has been a year filled with laughter, growth, and cherished moments that we've captured in this special Christmas newsletter.

May this season bring you peace, happiness, and the warmth of family love.`,
      image: '🎅'
    },
    {
      type: 'content',
      title: '2026 Family Highlights',
      content: `🎓 Celebrations
Graduations, birthdays, and special moments that brought us together

✈️ Adventures
New places explored and memories made across the globe

🏡 Home Sweet Home
Renovations, garden blooms, and cozy evenings

❤️ Growing Together
New additions to the family and strengthened bonds`,
      image: '🌟'
    },
    {
      type: 'content',
      title: 'Our Christmas Traditions',
      content: `1. Cookie Baking Day
The sweet smell of gingerbread fills our home

2. Christmas Eve Storytime
Gathering to read "The Night Before Christmas"

3. Family Ornament Exchange
Each year, we add a special ornament

4. Christmas Morning Breakfast
Our special recipe passed down through generations`,
      image: '🎄'
    },
    {
      type: 'content',
      title: 'Looking Ahead to 2027',
      content: `Our Hopes & Dreams:
• More family gatherings
• New adventures
• Continued health
• Spreading kindness

Christmas Wishes:
May your home be filled with laughter, your heart with joy, and your holidays with the warmth of family love.

With love,
The Sivakumar Family`,
      image: '⭐'
    },
    {
      type: 'back',
      title: 'Merry Christmas & Happy New Year!',
      content: 'May the magic of Christmas fill your heart and home with joy, peace, and love throughout the coming year.',
      contact: 'family@sivakumar.com\n(555) 123-4567\n123 Christmas Lane, North Pole'
    }
  ];

  const handleNextPage = () => {
    if (currentPage < totalPages - 1 && !isTurning) {
      setIsTurning(true);
      setTimeout(() => {
        setCurrentPage(prev => prev + 1);
        setTimeout(() => setIsTurning(false), 300);
      }, 300);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0 && !isTurning) {
      setIsTurning(true);
      setTimeout(() => {
        setCurrentPage(prev => prev - 1);
        setTimeout(() => setIsTurning(false), 300);
      }, 300);
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) {
      // Create audio element if it doesn't exist
      audioRef.current = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
      audioRef.current.loop = true;
    }
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => {
        console.log('Audio play failed:', e);
        // Fallback to showing a message
        alert('Christmas music would play here! 🎵 Add your favorite Christmas song URL.');
      });
    }
    setIsPlaying(!isPlaying);
  };

  const toggleSnow = () => {
    setShowSnow(!showSnow);
  };

  const renderPage = (page, index) => {
    const isActive = index === currentPage;
    const pageClass = `page ${page.type}-page ${isActive ? 'active' : ''} ${index < currentPage ? 'turned' : ''}`;
    
    switch(page.type) {
      case 'cover':
        return (
          <div key={index} className={pageClass}>
            <div className="page-content">
              <div className="cover-title">{page.title}</div>
              <div className="cover-year">{page.year}</div>
              <div className="cover-subtitle">{page.subtitle}</div>
              <div className="cover-ornament">🎄</div>
              <div className="open-instruction">Click anywhere to open book →</div>
            </div>
          </div>
        );
        
      case 'header':
        return (
          <div key={index} className={pageClass}>
            <div className="page-content">
              <h1 className="page-main-title">{page.title}</h1>
              
              <div className="credits-section">
                <div className="credit-card">
                  <div className="credit-icon">📝</div>
                  <div className="credit-content">
                    <h3>Interviewed by</h3>
                    <p className="credit-name">{page.interviewedBy}</p>
                    <p className="credit-role">Family Historian & Memory Keeper</p>
                  </div>
                </div>
                
                <div className="credit-card">
                  <div className="credit-icon">✍️</div>
                  <div className="credit-content">
                    <h3>Written by</h3>
                    <p className="credit-name">{page.writtenBy}</p>
                    <p className="credit-role">Storyteller & Christmas Spirit</p>
                  </div>
                </div>
              </div>
              
              <div className="page-quote">
                <div className="quote-mark">"</div>
                <p>{page.quote}</p>
                <div className="quote-author">- Mary Ellen Chase</div>
              </div>
              
              <div className="page-number">Page {index}</div>
            </div>
          </div>
        );
        
      case 'content':
        return (
          <div key={index} className={pageClass}>
            <div className="page-content">
              <h2 className="page-title">{page.title}</h2>
              
              <div className="content-area">
                <pre className="content-text">{page.content}</pre>
                
                <div className="content-image">
                  <div className="image-display">{page.image}</div>
                </div>
              </div>
              
              <div className="page-number">Page {index}</div>
            </div>
          </div>
        );
        
      case 'back':
        return (
          <div key={index} className={pageClass}>
            <div className="page-content">
              <h2 className="closing-title">{page.title}</h2>
              
              <div className="closing-message">
                <p>{page.content}</p>
              </div>
              
              <div className="contact-info">
                <pre>{page.contact}</pre>
              </div>
              
              <div className="book-footer">
                <p>© 2026 Sivakumar Family Christmas Newsletter</p>
                <p>Printed with ❤️ for our loved ones</p>
              </div>
              
              <div className="page-number">The End</div>
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  useEffect(() => {
    // Clean up audio on unmount
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  return (
    <div className="app">
      {/* Snow Effect */}
      {showSnow && (
        <div className="snow-container">
          {Array.from({ length: 30 }).map((_, i) => (
            <div 
              key={i} 
              className="snowflake"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 7}s`
              }}
            >
              ❄️
            </div>
          ))}
        </div>
      )}

      {/* Book Container */}
      <div className="book-container" onClick={handleNextPage}>
        <div className={`book ${isTurning ? 'turning' : ''}`}>
          {/* Previous pages (stacked on left) */}
          <div className="page-stack left-stack">
            {pages.slice(0, currentPage).map((page, index) => (
              <div key={index} className="stacked-page">
                {renderPage(page, index)}
              </div>
            ))}
          </div>
          
          {/* Current page */}
          <div className="current-page-container">
            {renderPage(pages[currentPage], currentPage)}
          </div>
          
          {/* Next pages placeholder */}
          <div className="page-stack right-stack">
            {pages.slice(currentPage + 1).map((page, index) => (
              <div key={index + currentPage + 1} className="stacked-page">
                {renderPage(page, index + currentPage + 1)}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Book Controls */}
      <div className="book-controls">
        <button 
          className={`nav-btn prev-btn ${currentPage === 0 ? 'disabled' : ''}`}
          onClick={handlePrevPage}
          disabled={currentPage === 0 || isTurning}
        >
          ← Previous
        </button>
        
        <div className="page-indicator">
          Page {currentPage + 1} of {totalPages}
        </div>
        
        <button 
          className={`nav-btn next-btn ${currentPage === totalPages - 1 ? 'disabled' : ''}`}
          onClick={handleNextPage}
          disabled={currentPage === totalPages - 1 || isTurning}
        >
          Next →
        </button>
      </div>

      {/* Interactive Controls */}
      <div className="interactive-controls">
        <button 
          className={`control-btn music-btn ${isPlaying ? 'playing' : ''}`}
          onClick={toggleMusic}
        >
          <span className="btn-icon">🎵</span>
          <span className="btn-text">{isPlaying ? 'Pause Music' : 'Play Music'}</span>
        </button>
        
        <button 
          className={`control-btn snow-btn ${showSnow ? 'active' : ''}`}
          onClick={toggleSnow}
        >
          <span className="btn-icon">❄️</span>
          <span className="btn-text">{showSnow ? 'Hide Snow' : 'Show Snow'}</span>
        </button>
        
        <button 
          className="control-btn print-btn"
          onClick={() => window.print()}
        >
          <span className="btn-icon">🖨️</span>
          <span className="btn-text">Print Book</span>
        </button>
      </div>

      {/* Instructions */}
      <div className="instructions">
        <p>📖 Click anywhere on the book to turn the page</p>
        <p>🎮 Use buttons below to control music and snow</p>
        <p>✨ Enjoy your family's Christmas story!</p>
      </div>

      {/* Page Corner Decoration */}
      <div className="page-corner" onClick={handleNextPage}>
        <div className="corner-text">Turn Page →</div>
      </div>
    </div>
  );
}

export default App;