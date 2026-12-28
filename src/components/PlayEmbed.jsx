import { useRef, useState } from "react";

// Playable demo inside a case study. Nothing from the demo is downloaded until the visitor presses
// Play (the games weigh several MB). With more than one option, tabs switch between them.
export default function PlayEmbed({ play, poster }) {
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);
  const stage = useRef(null);
  const frame = useRef(null);
  const option = play.options[active];

  const fullscreen = () => {
    stage.current?.requestFullscreen?.().then(() => frame.current?.focus()).catch(() => {});
  };

  return (
    <div className="play">
      {play.options.length > 1 && (
        <div className="play__tabs" role="group" aria-label="Choose a version">
          {play.options.map((o, i) => (
            <button key={o.url} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{o.label}</button>
          ))}
        </div>
      )}
      <div ref={stage} className={`play__stage play__stage--${play.shape}`}>
        {started ? (
          <iframe
            key={option.url}
            ref={frame}
            src={option.url}
            title={option.label}
            allow="autoplay; fullscreen; gamepad"
            onLoad={() => frame.current?.focus()}
          />
        ) : (
          <button type="button" className="play__start" onClick={() => setStarted(true)}>
            <img src={poster} alt="" loading="lazy" />
            <span className="btn btn--primary btn--xl">▶ {play.action ?? "Play"} {option.label}</span>
          </button>
        )}
      </div>
      <div className="play__bar">
        <p>{play.controls}</p>
        <div>
          {started && <button type="button" className="play__link" onClick={fullscreen}>Fullscreen</button>}
          <a className="play__link" href={play.site} target="_blank" rel="noreferrer">Open in a new tab ↗</a>
        </div>
      </div>
    </div>
  );
}
