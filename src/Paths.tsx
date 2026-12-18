import PathCard from "./PathCard";

type DocumentaryPath= {
  id: number;
  title: string;
  imageClass: string;
};

const paths: DocumentaryPath[] = [
  {
    id: 1,
    title: "THE PLAYERS",
    imageClass: "path-one",
  },
  {
    id: 2,
    title: "THE PEOPLE BEHIND THE SCENE",
    imageClass: "path-two",
  },
  {
    id: 3,
    title: "THE ATMOSPHERE",
    imageClass: "path-three",
  },
];    
type PathsProps = {
  onBack: () => void;
  onSelect: (title: string, imageClass: string) => void;
};


function Paths({ onBack, onSelect }: PathsProps) {
  return (
    <section className="paths">
      <button className="nav-button" onClick={onBack}>
        ← HOME
      </button>
      <div className="paths-intro">
        <p> IL DOCUMENTARIO </p>
      <h2>
          TRE STORIE.
          <span>UN'UNICA DESTINAZIONE.</span>
        </h2>

        <p>Scegli da dove iniziare.</p>
      </div>
        <div className="paths-container">
        {paths.map((path) => (
          <PathCard
            key={path.id}
            title={path.title}
            imageClass={path.imageClass}
            onSelect={() => onSelect(path.title, path.imageClass)}
          />
        ))}
      </div>
    </section>
  );
}


export default Paths;