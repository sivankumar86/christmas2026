import React from 'react';
import './App.css';

function App() {
  return (
    <div className="app">
      {/* Christmas Snow Background */}
      <div className="snow-background">
        {Array.from({ length: 50 }).map((_, i) => (
          <div key={i} className="snowflake" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${5 + Math.random() * 10}s`
          }}>❄️</div>
        ))}
      </div>

      {/* Book Cover */}
      <div className="book-cover">
        <div className="cover-content">
          <div className="cover-title">Our Family's Christmas Newsletter</div>
          <div className="cover-year">2026</div>
          <div className="cover-subtitle">A Shine Booklet of Memories & Joy</div>
          <div className="cover-ornament">🎄</div>
        </div>
      </div>

      {/* Main Booklet Content */}
      <main className="booklet">
        {/* Header Page 1 */}
        <section className="header-page page-1">
          <div className="page-content">
            <div className="ornament-left">🎁</div>
            <div className="ornament-right">🌟</div>
            
            <h1 className="main-header">Our Family's Christmas Newsletter 2026</h1>
            
            <div className="interview-section">
              <div className="interview-card">
                <div className="card-header">
                  <div className="card-icon">📝</div>
                  <h2>Interviewed by</h2>
                </div>
                <div className="card-content">
                  <h3 className="interviewer">Lakhshi Sivakumar</h3>
                  <p className="interviewer-title">Family Historian & Chief Memory Keeper</p>
                </div>
              </div>

              <div className="interview-card">
                <div className="card-header">
                  <div className="card-icon">✍️</div>
                  <h2>Written by</h2>
                </div>
                <div className="card-content">
                  <h3 className="writer">Lakhshi Sivakumar</h3>
                  <p className="writer-title">Storyteller & Christmas Spirit Ambassador</p>
                </div>
              </div>
            </div>

            <div className="christmas-quote">
              <div className="quote-icon">❄️</div>
              <p>"Christmas is not a date, but a state of heart."</p>
              <div className="quote-author">- Mary Ellen Chase</div>
            </div>
          </div>
        </section>

        {/* Page 2: Christmas Message */}
        <section className="content-page page-2">
          <div className="page-content">
            <h2 className="page-title">🎅 A Message from Our Family</h2>
            
            <div className="message-content">
              <div className="message-text">
                <p>Dear Family & Friends,</p>
                <p>As the snow gently falls and the Christmas lights twinkle, we gather to share the joy and blessings of this wonderful year with you.</p>
                <p>2026 has been a year filled with laughter, growth, and cherished moments that we've captured in this special Christmas newsletter.</p>
              </div>
              
              <div className="family-photo-placeholder">
                <div className="photo-frame">
                  <div className="photo-content">📸 Family Photo 2026</div>
                  <div className="photo-caption">Capturing memories that last a lifetime</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Page 3: Family Highlights */}
        <section className="content-page page-3">
          <div className="page-content">
            <h2 className="page-title">🌟 2026 Family Highlights</h2>
            
            <div className="highlights-grid">
              <div className="highlight-card">
                <div className="highlight-icon">🎓</div>
                <h3>Celebrations</h3>
                <p>Graduations, birthdays, and special moments that brought us together</p>
              </div>
              
              <div className="highlight-card">
                <div className="highlight-icon">✈️</div>
                <h3>Adventures</h3>
                <p>New places explored and memories made across the globe</p>
              </div>
              
              <div className="highlight-card">
                <div className="highlight-icon">🏡</div>
                <h3>Home Sweet Home</h3>
                <p>Renovations, garden blooms, and cozy evenings by the fireplace</p>
              </div>
              
              <div className="highlight-card">
                <div className="highlight-icon">❤️</div>
                <h3>Growing Together</h3>
                <p>New additions to the family and strengthened bonds</p>
              </div>
            </div>
          </div>
        </section>

        {/* Page 4: Christmas Traditions */}
        <section className="content-page page-4">
          <div className="page-content">
            <h2 className="page-title">🎄 Our Christmas Traditions</h2>
            
            <div className="traditions-list">
              <div className="tradition-item">
                <div className="tradition-number">1</div>
                <div className="tradition-content">
                  <h3>Cookie Baking Day</h3>
                  <p>The sweet smell of gingerbread fills our home every December</p>
                </div>
              </div>
              
              <div className="tradition-item">
                <div className="tradition-number">2</div>
                <div className="tradition-content">
                  <h3>Christmas Eve Storytime</h3>
                  <p>Gathering around to read "The Night Before Christmas"</p>
                </div>
              </div>
              
              <div className="tradition-item">
                <div className="tradition-number">3</div>
                <div className="tradition-content">
                  <h3>Family Ornament Exchange</h3>
                  <p>Each year, we add a special ornament to our family tree</p>
                </div>
              </div>
              
              <div className="tradition-item">
                <div className="tradition-number">4</div>
                <div className="tradition-content">
                  <h3>Christmas Morning Breakfast</h3>
                  <p>Our special recipe passed down through generations</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Page 5: Looking Ahead */}
        <section className="content-page page-5">
          <div className="page-content">
            <h2 className="page-title">⭐ Looking Ahead to 2027</h2>
            
            <div className="wishes-section">
              <div className="wishes-card">
                <h3>Our Hopes & Dreams</h3>
                <ul>
                  <li>More family gatherings and celebrations</li>
                  <li>New adventures and travel plans</li>
                  <li>Continued health and happiness</li>
                  <li>Spreading kindness in our community</li>
                </ul>
              </div>
              
              <div className="wishes-card">
                <h3>Christmas Wishes</h3>
                <p>May your home be filled with laughter, your heart with joy, and your holidays with the warmth of family love.</p>
                <div className="signature">
                  <p>With love,</p>
                  <p className="family-name">The Sivakumar Family</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Back Cover */}
        <section className="back-cover">
          <div className="cover-content">
            <div className="closing-message">
              <h3>Merry Christmas & Happy New Year!</h3>
              <p>May the magic of Christmas fill your heart and home with joy, peace, and love throughout the coming year.</p>
            </div>
            
            <div className="contact-info">
              <p>📧 family@sivakumar.com</p>
              <p>📞 (555) 123-4567</p>
              <p>📍 123 Christmas Lane, North Pole</p>
            </div>
            
            <div className="booklet-footer">
              <p>© 2026 Sivakumar Family Christmas Newsletter</p>
              <p>Printed with ❤️ for our loved ones</p>
            </div>
          </div>
        </section>
      </main>

      {/* Christmas Controls */}
      <div className="christmas-controls">
        <button className="music-toggle">
          <span className="music-icon">🎵</span> Christmas Music
        </button>
        <button className="snow-toggle">
          <span className="snow-icon">❄️</span> Snow Effect
        </button>
        <button className="print-booklet">
          <span className="print-icon">🖨️</span> Print Booklet
        </button>
      </div>

      {/* Footer */}
      <footer className="booklet-footer-bottom">
        <p>Scroll to experience our Christmas story • Turn up the holiday cheer! 🎄</p>
        <p className="credits">Designed with love by Lakhshi Sivakumar • Christmas 2026</p>
      </footer>
    </div>
  );
}

export default App;