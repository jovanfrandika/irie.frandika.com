import React, { useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './index.module.css';

const BREW = 'brew install jovanfrandika/tap/irie';

// Bar heights for the halftone visualizer: a typical music spectrum shape.
const BARS = Array.from({ length: 24 }, (_, i) => {
  const x = i / 23;
  const shape = 0.35 + 0.6 * Math.exp(-((x - 0.2) ** 2) / 0.05) + 0.22 * Math.sin(x * 9);
  const hi = Math.min(0.96, Math.max(0.22, shape * (0.82 + 0.18 * Math.sin(i * 2.3))));
  return { hi, lo: hi * (0.25 + 0.2 * Math.abs(Math.sin(i * 1.7))), dur: 0.5 + 0.6 * Math.abs(Math.sin(i * 0.9)) };
});

const FEATURES = [
  ['Listen', 'irie plays Spotify itself, through Spotify’s official player, in an invisible system web view. No Spotify app, no Chrome, about 170 MB.'],
  ['Visualize', 'A live spectrum of what you’re hearing, in three styles, or a row of cats that dance to it. On macOS it listens to its own output, after asking once.'],
  ['Lyrics', 'Time-synced lyrics that follow the song, from the open LRCLIB database. Press L.'],
  ['Podcasts', 'The shows you follow, with resume, and the transcript on screen when a podcast publishes one.'],
  ['Browse', 'Playlists, Liked Songs, artists and albums as pages. Jump from any track to its artist or album.'],
  ['Queue', 'See what’s next and add to it from anywhere with a single key.'],
  ['Themes', 'Eight to pick from, two of them halftone ink on paper, plus auto, which follows the cover art and the beat.'],
  ['Touch Bar', 'Playback buttons, theme and style switches, and the visualizer in your theme, on MacBooks that have one.'],
  ['Command line', 'irie status, play, next, queue add: for scripts, shortcuts and status bars.'],
];

function Ornament() {
  return (
    <div className={styles.ornament} aria-hidden="true">
      <span />
      <svg viewBox="0 0 24 24" width="18" height="18">
        <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <line x1="12" y1="3" x2="12" y2="21" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
          <line x1="18.4" y1="5.6" x2="5.6" y2="18.4" />
        </g>
      </svg>
      <span />
    </div>
  );
}

function CopyCommand() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(BREW);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable: the command is visible to select */
    }
  };
  return (
    <div className={styles.command}>
      <code>
        <span className={styles.prompt}>$ </span>
        {BREW}
      </code>
      <button type="button" className={styles.copy} onClick={copy}>
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}

function Terminal() {
  return (
    <figure className={styles.terminal} aria-label="irie’s Now Playing screen with a halftone visualizer">
      <div className={styles.tabs}>
        <span className={styles.brand}>irie</span>
        <span>1 Profile</span>
        <span className={styles.tabOn}>2 Now Playing</span>
        <span>3 Explore</span>
        <span>4 Library</span>
        <span>5 Search</span>
        <span>6 Queue</span>
        <span>7 Podcasts</span>
        <span>8 Audiobooks</span>
      </div>
      <div className={styles.track}>
        <div className={styles.trackName}>Midnight Riddim</div>
        <div className={styles.trackArtist}>The Night Owls · 2026</div>
      </div>
      <div className={styles.viz} aria-hidden="true">
        {BARS.map((b, i) => (
          <span
            key={i}
            style={{ '--hi': b.hi.toFixed(2), '--lo': b.lo.toFixed(2), animationDuration: `${b.dur.toFixed(2)}s`, animationDelay: `${(-b.dur * (i % 5) / 5).toFixed(2)}s` }}
          />
        ))}
      </div>
      <div className={styles.player}>
        <span>▶ Midnight Riddim</span>
        <span className={styles.progress} />
        <span>1:12 / 3:34</span>
      </div>
    </figure>
  );
}

export default function Home() {
  return (
    <Layout
      title="Spotify, in your terminal"
      description="irie is a Spotify client for the terminal: play music, watch a live visualizer, browse playlists, artists and albums, queue tracks and follow the lyrics."
    >
      <main className={styles.page}>
        <header className={styles.hero}>
          <div className={styles.heroText}>
            <p className="kicker">A Spotify client for the terminal</p>
            <h1 className={styles.name}>irie</h1>
            <p className={styles.tagline}>
              Spotify, in your <span className="press">terminal</span>.
            </p>
            <p className={styles.lede}>
              Play music, watch a live visualizer of what you’re hearing, browse your playlists, artists and albums,
              line up the queue and follow the lyrics, without leaving the command line.
            </p>
            <div className={styles.actions}>
              <Link className="pill pill--solid" to="/docs/getting-started/install">
                Get started
              </Link>
              <Link className="pill" to="/docs/intro">
                Read the docs
              </Link>
              <a className="pill" href="https://github.com/jovanfrandika/irie">
                GitHub
              </a>
            </div>
          </div>
          <Terminal />
        </header>

        <Ornament />

        <section className={styles.section} aria-labelledby="features">
          <p className="kicker">What it does</p>
          <h2 id="features" className={styles.headline}>
            Everything you need, no window required.
          </h2>
          <dl className={styles.features}>
            {FEATURES.map(([name, text]) => (
              <div key={name} className={styles.feature}>
                <dt>{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Ornament />

        <section className={styles.section} aria-labelledby="install">
          <p className="kicker">Install</p>
          <h2 id="install" className={styles.headline}>
            Three steps, five minutes.
          </h2>
          <ol className={styles.steps}>
            <li>
              <span className={styles.stepTitle}>Install it</span>
              <CopyCommand />
              <span className={styles.stepNote}>
                macOS via Homebrew, or <a href="https://github.com/jovanfrandika/irie/releases/latest">download</a> for
                macOS and Windows.
              </span>
            </li>
            <li>
              <span className={styles.stepTitle}>Make your Spotify app</span>
              <span className={styles.stepNote}>
                A free developer app of your own, so irie has its own quota.{' '}
                <Link to="/docs/getting-started/spotify-app">Step-by-step guide</Link>.
              </span>
            </li>
            <li>
              <span className={styles.stepTitle}>Log in and play</span>
              <code className={styles.inline}>irie login && irie</code>
            </li>
          </ol>
          <p className={styles.fine}>
            Needs Spotify Premium. irie uses only Spotify’s public Web API and Web Playback SDK, and isn’t affiliated
            with or endorsed by Spotify.
          </p>
        </section>
      </main>
    </Layout>
  );
}
