import { useState } from "react";
import type { Remote } from "./useRemote";
import Trailer from "./Trailer";

type StoryItem = {
  id: number;
  title: string;
  area?: string;
  text?: string;
  words?: string;
  caption?: string;
  curiosity?: string;
  image?: string;
  imageNote?: string;
  video?: string;
  videoNote?: string;
};

export type StoryData = {
  subtitle: string;
  areas?: string[];
  items: StoryItem[];
  trailerHint: string;
  finalTrailer: string;
};

function TrailerSection({ hint, src }: { hint: string; src: string }) {
  return (
    <div className="story-box trailer-box">
      <h2>TRAILER FINALE</h2>
      <p className="trailer-hint">{hint}</p>
      {src ? (
        <Trailer src={src} />
      ) : (
        <div className="media-placeholder wide">
          [QUI ANDRÀ IL VIDEO TRAILER FINALE]
        </div>
      )}
    </div>
  );
}

function PlayersView({ data }: { data: StoryData }) {
  const [selected, setSelected] = useState<StoryItem | null>(null);
  const [showCuriosity, setShowCuriosity] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);

  return (
    <div className="story-content">
      <p className="story-subtitle">{data.subtitle}</p>

      <div className="players-grid">
        {data.items.map((item) => (
          <button
            key={item.id}
            className={
              selected?.id === item.id ? "story-card active" : "story-card"
            }
            onClick={() => {
              setSelected(item);
              setShowCuriosity(false);
              setShowTrailer(false);
            }}
          >
            <span className="card-label">MOMENTO</span>
            <strong>{item.title}</strong>
          </button>
        ))}
      </div>

      {selected && (
        <div className="story-box players-box">
          <h2>{selected.title}</h2>
          {selected.text && <p className="diary-text">{selected.text}</p>}

          <div className="media-row">
            {selected.image ? (
              <img src={selected.image} alt={selected.title} />
            ) : (
              <div className="media-placeholder">
                [FOTO: {selected.imageNote}]
              </div>
            )}

            {selected.video ? (
              <Trailer src={selected.video} />
            ) : (
              <div className="media-placeholder">
                [CLIP IN LOOP AL PASSAGGIO DEL MOUSE: {selected.videoNote}]
              </div>
            )}
          </div>

          <button
            className="nav-button"
            onClick={() => setShowCuriosity((c) => !c)}
          >
            {showCuriosity ? "NASCONDI CURIOSITÀ" : "SCOPRI LA CURIOSITÀ"}
          </button>

          {showCuriosity && selected.curiosity && (
            <p className="curiosity-box">{selected.curiosity}</p>
          )}
        </div>
      )}

      <button
        className="nav-button"
        onClick={() => {
          setSelected(null);
          setShowTrailer(true);
        }}
      >
        TRAILER FINALE
      </button>

      {showTrailer && (
        <TrailerSection hint={data.trailerHint} src={data.finalTrailer} />
      )}
    </div>
  );
}

function BehindView({ data }: { data: StoryData }) {
  const [area, setArea] = useState("Tutte");
  const [selected, setSelected] = useState<StoryItem | null>(null);
  const [showCuriosity, setShowCuriosity] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);
  const areas = data.areas ? data.areas : [];

  return (
    <div className="story-content">
      <p className="story-subtitle">{data.subtitle}</p>

      <div className="filter-bar">
        {areas.map((a) => (
          <button
            key={a}
            className={area === a ? "filter-button active" : "filter-button"}
            onClick={() => {
              setArea(a);
              setSelected(null);
              setShowCuriosity(false);
              setShowTrailer(false);
            }}
          >
            {a}
          </button>
        ))}
      </div>

      <div className="behind-grid">
        {data.items.map((item) => {
          if (area !== "Tutte" && item.area !== area) return null;
          return (
            <button
              key={item.id}
              className={
                selected?.id === item.id
                  ? "story-card behind-card active"
                  : "story-card behind-card"
              }
              onClick={() => {
                setSelected(item);
                setShowCuriosity(false);
                setShowTrailer(false);
              }}
            >
              <span className="card-label">{item.area}</span>
              <strong>{item.title}</strong>
              {item.caption && (
                <span className="card-caption">{item.caption}</span>
              )}
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="story-box behind-box">
          <span className="card-label">{selected.area}</span>
          <h2>{selected.title}</h2>
          {selected.text && <p>{selected.text}</p>}
          {selected.caption && (
            <p className="card-caption">{selected.caption}</p>
          )}

          <div className="media-row">
            {selected.image ? (
              <img src={selected.image} alt={selected.title} />
            ) : (
              <div className="media-placeholder">
                [FOTO: {selected.imageNote}]
              </div>
            )}

            {selected.video ? (
              <Trailer src={selected.video} />
            ) : (
              <div className="media-placeholder">
                [CLIP DIETRO LE QUINTE: {selected.videoNote}]
              </div>
            )}
          </div>

          <button
            className="nav-button"
            onClick={() => setShowCuriosity((c) => !c)}
          >
            {showCuriosity ? "CHIUDI BOX" : "LO SAPEVI CHE..."}
          </button>

          {showCuriosity && selected.curiosity && (
            <p className="curiosity-box">{selected.curiosity}</p>
          )}
        </div>
      )}

      <button
        className="nav-button"
        onClick={() => {
          setSelected(null);
          setShowTrailer(true);
        }}
      >
        TRAILER FINALE
      </button>

      {showTrailer && (
        <TrailerSection hint={data.trailerHint} src={data.finalTrailer} />
      )}
    </div>
  );
}

function AtmosphereView({ data }: { data: StoryData }) {
  const [selected, setSelected] = useState<StoryItem | null>(null);
  const [showCuriosity, setShowCuriosity] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);

  return (
    <div className="story-content">
      <p className="story-subtitle">{data.subtitle}</p>

      <div className="atmosphere-list">
        {data.items.map((item) => (
          <button
            key={item.id}
            className={
              selected?.id === item.id
                ? "story-card atmosphere-card active"
                : "story-card atmosphere-card"
            }
            onClick={() => {
              setSelected(item);
              setShowCuriosity(false);
              setShowTrailer(false);
            }}
          >
            <span className="card-label">QUADRO</span>
            <strong>{item.title}</strong>
          </button>
        ))}
      </div>

      {selected && (
        <div className="story-box atmosphere-box">
          {selected.image ? (
            <img src={selected.image} alt={selected.title} />
          ) : (
            <div className="media-placeholder wide">
              [FOTO PANORAMICA AD ALTO CONTRASTO: {selected.imageNote}]
            </div>
          )}

          <h2>{selected.title}</h2>
          {selected.words && (
            <p className="atmosphere-words">{selected.words}</p>
          )}

          {selected.video ? (
            <Trailer src={selected.video} />
          ) : (
            <div className="media-placeholder">
              [CLIP AMBIENTALE: {selected.videoNote}]
            </div>
          )}

          <button
            className="nav-button"
            onClick={() => setShowCuriosity((c) => !c)}
          >
            {showCuriosity ? "NASCONDI CURIOSITÀ" : "RITI DEL TIFO"}
          </button>

          {showCuriosity && selected.curiosity && (
            <p className="curiosity-box">{selected.curiosity}</p>
          )}
        </div>
      )}

      <button
        className="nav-button"
        onClick={() => {
          setSelected(null);
          setShowTrailer(true);
        }}
      >
        TRAILER FINALE
      </button>

      {showTrailer && (
        <TrailerSection hint={data.trailerHint} src={data.finalTrailer} />
      )}
    </div>
  );
}

export function StoryResults({
  imageClass,
  story,
}: {
  imageClass: string;
  story: Remote<StoryData>;
}) {
  switch (story.status) {
    case "idle":
      return <p>Seleziona un percorso</p>;
    case "loading":
      return <p role="status">Loading…</p>;
    case "error":
      return <p role="alert">{story.message}</p>;
    case "ready":
      if (story.data.items.length === 0) return <p>No results</p>;
      if (imageClass === "path-one") return <PlayersView data={story.data} />;
      if (imageClass === "path-two") return <BehindView data={story.data} />;
      return <AtmosphereView data={story.data} />;
  }
}