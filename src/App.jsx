import React from 'react';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="snowflakes">❄️❄️❄️</div>
        <h1>🎄 Merry Christmas 2026! 🎄</h1>
        <p className="subtitle">A festive celebration built with React & Vite</p>
        <div className="snowflakes">❄️❄️❄️</div>
      </header>

      <main className="main-content">
        <section className="hero">
          <div className="hero-content">
            <h2>🌟 Christmas Countdown</h2>
            <div className="countdown">
              <div className="countdown-item">
                <span className="countdown-number">1</span>
                <span className="countdown-label">Day</span>
              </div>
              <div className="countdown-item">
                <span className="countdown-number">12</span>
                <span className="countdown-label">Hours</span>
              </div>
              <div className="countdown-item">
                <span className="countdown-number">45</span>
                <span className="countdown-label">Minutes</span>
              </div>
            </div>
            
            <div className="features">
              <div className="feature-card">
                <div className="feature-icon">🎁</div>
                <h3>Virtual Gift Exchange</h3>
                <p>Share digital gifts with friends and family</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">🎵</div>
                <h3>Christmas Music</h3>
                <p>Festive playlist to set the mood</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">🦌</div>
                <h3>Santa Tracker</h3>
                <p>Follow Santa's journey around the world</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">❄️</div>
                <h3>Snow Effects</h3>
                <p>Beautiful winter animations</p>
              </div>
            </div>
          </div>
        </section>

        <section className="instructions">
          <h2>🎅 Christmas Activities</h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Decorate Tree</h3>
              <p>Virtual Christmas tree decoration</p>
            </div>
            
            <div className="step">
              <div className="step-number">2</div>
              <h3>Write to Santa</h3>
              <p>Send your wishlist to the North Pole</p>
            </div>
            
            <div className="step">
              <div className="step-number">3</div>
              <h3>Christmas Recipes</h3>
              <p>Traditional holiday cooking guide</p>
            </div>
            
            <div className="step">
              <div className="step-number">4</div>
              <h3>Gift Ideas</h3>
              <p>Perfect presents for everyone</p>
            </div>
          </div>
        </section>

        <section className="deploy-section">
          <h2>🚀 Hosted on GitHub Pages</h2>
          <p>Your Christmas 2026 website is live at:</p>
          
          <div className="url-display">
            <code>https://your-username.github.io/christmas2026</code>
          </div>
          
          <div className="github-link">
            <a 
              href="https://github.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="github-btn"
            >
              <span className="github-icon">🐙</span>
              View on GitHub
            </a>
            <a 
              href="https://pages.github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="pages-btn"
            >
              <span className="pages-icon">🌐</span>
              GitHub Pages Info
            </a>
          </div>

          <div className="note">
            <p>💡 <strong>Note:</strong> Each GitHub repository can have its own GitHub Pages site!</p>
            <p>Your other projects can be hosted at:</p>
            <ul>
              <li><code>username.github.io/project1</code></li>
              <li><code>username.github.io/project2</code></li>
              <li><code>username.github.io/project3</code></li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <p>🎅 Built with ❤️ for Christmas 2026 using React + Vite</p>
          <p className="footer-links">
            <a href="https://react.dev" target="_blank" rel="noopener noreferrer">React</a> • 
            <a href="https://vite.dev" target="_blank" rel="noopener noreferrer">Vite</a> • 
            <a href="https://pages.github.com" target="_blank" rel="noopener noreferrer">GitHub Pages</a> • 
            <a href="https://github.com/features/pages" target="_blank" rel="noopener noreferrer">Docs</a>
          </p>
          <p className="copyright">🎄 Merry Christmas and Happy New Year 2026! 🎆</p>
          <p className="copyright">© 2026 Christmas Celebration Project. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;