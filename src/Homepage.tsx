import { useState } from "react";

function Homepage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <section id="home"className="homepage">
      <nav className="top-nav">
        <div className="menu-container">
         <button
            className="nav-button"
            onClick={() => setIsMenuOpen(open => !open)}
          >
            {isMenuOpen ? "CHIUDI" : "MENU"}
          </button>

          {isMenuOpen && (
            <div className="menu-panel">
              <a href="#home" onClick={() => setIsMenuOpen(false)}>
                HOMEPAGE
              </a>

              <a href="#percorsi" onClick={() => setIsMenuOpen(false)}>
                PERCORSI
              </a>

              <a href="#contatti" onClick={() => setIsMenuOpen(false)}>
                CONTATTI
              </a>
            </div>
          )}
        </div>

        <a href="#contatti" className="nav-button">
          CONTATTI
        </a>
      </nav>

      <div className="hero-content">
        <h1>BEYOND 40</h1>

        <a href="#percorsi" className="discover-button">
          SCOPRI
        </a>
      </div>
    </section>
  );
}

export default Homepage;