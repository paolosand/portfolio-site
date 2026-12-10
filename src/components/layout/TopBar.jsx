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
          <span className="tb-label-full">resume</span>
          <span className="tb-label-short">cv</span>
          <span className="tb-arrow" aria-hidden="true">↓</span>
        </a>
        <a href={`mailto:${portfolioData.personal.email}`} aria-label="Email Paolo">
          <span aria-hidden="true">✉</span>
          <span className="tb-label-full">contact</span>
        </a>
      </div>
    </header>
  );
}
