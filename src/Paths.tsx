import PathCard from "./PathCard";

function Paths() {
  return (
    <section id="percorsi" className="paths">
      <div className="paths-intro">
        <p>IL DOCUMENTARIO</p>

        <h2>
          TRE STORIE.
          <span>UN'UNICA DESTINAZIONE.</span>
        </h2>

        <p>Scegli da dove iniziare.</p>
      </div>

      <div className="paths-container">
        <PathCard
          title="THE PLAYERS"
          imageClass="path-one"
        />

        <PathCard
          title="THE PEOPLE BEHIND THE SCENE"
          imageClass="path-two"
        />

        <PathCard
          title="THE ATMOSPHERE"
          imageClass="path-three"
        />
      </div>
    </section>
  );
}

export default Paths;