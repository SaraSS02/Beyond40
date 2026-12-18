type HomepageProps = {
  onDiscover: () => void;
  onContacts: () => void;
};

function Homepage({ onDiscover, onContacts }: HomepageProps) {
  return (
    <section className="homepage">
      <nav className="top-nav">
        <a href="#percorsi" className="nav-button" onClick={onDiscover}>
          MENU
        </a>

        <a href="#contatti" className="nav-button" onClick={onContacts}>
          CONTATTI
        </a>
      </nav>

      <div className="hero-content">
        <h1>BEYOND 40</h1>

        <a href="#percorsi" className="discover-button" onClick={onDiscover}>
          SCOPRI
        </a>
      </div>
    </section>
  );
}

export default Homepage;