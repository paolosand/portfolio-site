import portfolioData from '../../data/portfolio.json';
import './TopBar.css';

export default function TopBar({ view, setView, onMusicClick }) {
  return (
    <header className="topbar">
      <div className="tb-mark">
        <span className="glyph">P/</span>
        <div>
          <div className="name">paolo sandejas</div>
        </div>
      </div>
      <nav className="tb-nav">
        <button className={view === 'chat' ? 'is-active' : ''} onClick={() => setView('chat')}>
          <span className="dot"></span>
          <span className="tb-label-full">chat / pao-gpt</span>
          <span className="tb-label-short">chat</span>
        </button>
        <button className={view === 'portfolio' ? 'is-active' : ''} onClick={() => setView('portfolio')}>
          <span className="dot"></span>
          <span className="tb-label-full">portfolio</span>
          <span className="tb-label-short">portfolio</span>
        </button>
        <button className="tb-nav-music" onClick={onMusicClick}>
          <span className="tb-label-full">♪ listen</span>
          <span className="tb-label-short">♪</span>
        </button>
      </nav>
      <div className="tb-links">
        <a href="/Paolo_Sandejas_Resume.pdf" target="_blank" rel="noopener noreferrer" aria-label="Resume (PDF)">
          <svg className="tb-icon" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="miter" aria-hidden="true">
            <path d="M3.5 1.75h6l3 3v9.5h-9z" />
            <path d="M9.5 1.75v3h3" />
            <path d="M5.5 8h5M5.5 10.5h5" />
          </svg>
          <span className="tb-label-full">resume</span>
        </a>
        <a href={`mailto:${portfolioData.personal.email}`} aria-label="Email Paolo">
          <svg className="tb-icon" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="miter" aria-hidden="true">
            <path d="M1.75 3.5h12.5v9H1.75z" />
            <path d="M1.75 3.5 8 8.75l6.25-5.25" />
          </svg>
          <span className="tb-label-full">contact</span>
        </a>
      </div>
    </header>
  );
}
