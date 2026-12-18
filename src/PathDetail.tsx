type PathDetailProps = {
  title: string;
  imageClass: string;
  onBack: () => void;
};

function PathDetail({ title, imageClass, onBack }: PathDetailProps) {
  return (
    <section className={`path-detail ${imageClass}`}>
      <nav className="top-nav">
        <button className="nav-button" onClick={onBack}>
          ← PERCORSI
        </button>
      </nav>

      <h1>{title}</h1>
    </section>
  );
}

export default PathDetail;