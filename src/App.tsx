import { useCallback, useState } from "react";
import "./App.css";

type DuckPosition = {
  x: number;
  y: number;
};

const TERMINAL_WIDTH = 1100;
const TERMINAL_HEIGHT = 760;
const DUCK_SAFE_DISTANCE = 90;
const MIN_TELEPORT_DISTANCE = TERMINAL_WIDTH / 3;

function getRandomDuckPosition(previous?: DuckPosition): DuckPosition {
  let next: DuckPosition = {
    x: 80 + Math.random() * (TERMINAL_WIDTH - 160),
    y: 80 + Math.random() * (TERMINAL_HEIGHT - 160),
  };

  if (!previous) return next;

  let attempts = 0;

  while (
    Math.hypot(next.x - previous.x, next.y - previous.y) <
      MIN_TELEPORT_DISTANCE &&
    attempts < 30
  ) {
    next = {
      x: 80 + Math.random() * (TERMINAL_WIDTH - 160),
      y: 80 + Math.random() * (TERMINAL_HEIGHT - 160),
    };

    attempts += 1;
  }

  return next;
}

export default function App() {
  const [duck, setDuck] = useState<DuckPosition>(() =>
    getRandomDuckPosition()
  );
  const [showComingSoon, setShowComingSoon] = useState(false);

  const handleMouseMove = useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      const terminal = event.currentTarget.getBoundingClientRect();

      const mouseX = event.clientX - terminal.left;
      const mouseY = event.clientY - terminal.top;

      const distance = Math.hypot(mouseX - duck.x, mouseY - duck.y);

      if (distance < DUCK_SAFE_DISTANCE) {
        setDuck((previous) => getRandomDuckPosition(previous));
      }
    },
    [duck]
  );

  return (
    <main className="screen">
      <section className="terminal" onMouseMove={handleMouseMove}>
        <div className="scanline" />

        <div className="top-meta">
          <span>QPD://BOOT_SEQUENCE</span>
        </div>

        <h1>
          QUESTIONABLE
          <br />
          PHILOSOPHY
          <br />
          DEPARTMENT
        </h1>

        <div className="status-block">
          <p>
            <span>Established</span> : By accident.
          </p>

          <p>
            <span>Mission</span> : Unknown.
          </p>

          <p>
            <span>Status</span> : Still Processing...
          </p>

          <button className="enter" onClick={() => setShowComingSoon(true)}>
            [ ENTER ]
          </button>
        </div>

        <div className="corner-note">
          <div>Established by accident.</div>
        </div>

        <div
          className="duck"
          style={{
            left: `${duck.x}px`,
            top: `${duck.y}px`,
          }}
        >
          🐤
        </div>

        {showComingSoon && (
          <div className="overlay" onClick={() => setShowComingSoon(false)}>
            <div
              className="overlay-content"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="overlay-title">COMING SOON</div>

              <div className="overlay-text">
  <p>Current progress:</p>
  <p>Insufficiently understood.</p>

  <br />

  <p>Status:</p>
  <p>Still Processing...</p>

  <br />

  <p>Please check again later.</p>

  <br />
</div>

              <button
                className="close-btn"
                onClick={() => setShowComingSoon(false)}
              >
                [ RETURN ]
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}