import { useRemote } from "./useRemote";
import { StoryResults } from "./PathStories";
import type { StoryData } from "./PathStories";

type PathDetailProps = {
  title: string;
  imageClass: string;
  onBack: () => void;
};

function PathDetail({ title, imageClass, onBack }: PathDetailProps) {
  const url = "/data/" + imageClass + ".json";
  const story = useRemote<StoryData>(url);

  return (
    <section className="path-detail">
      <div className={`path-hero ${imageClass}`}>
        <nav className="top-nav">
          <button className="nav-button" onClick={onBack}>
            ← PERCORSI
          </button>
        </nav>

        <h1>{title}</h1>

        <p className="scroll-hint">↓ SCORRI PER ESPLORARE</p>
      </div>

      <div className="path-detail-content">
        <StoryResults imageClass={imageClass} story={story} />
      </div>
    </section>
  );
}

export default PathDetail;