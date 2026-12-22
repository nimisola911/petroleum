import { useState } from 'react'
import './movie.css'
import { Link } from 'react-router-dom'


const heroImage =
  'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1920&q=90'

const rows = [
  {
    title: 'Critically Acclaimed Series',
    id: 'acclaimed',
    movies: [
      ['Money Heist', 'money-heist'],
      ['Squid Game', 'squid-game'],
      ['Walking Dead', 'walking-dead'],
      ['Stranger Things', 'stranger-things'],
      ['Elite', 'elite'],
      ['Narcos', 'narcos'],
    ],
  },
  {
    title: 'Suspense Films',
    id: 'suspense',
    movies: [
      ['Confessions', 'confessions'],
      ['4:18', 'four-eighteen'],
      ['Thrash', 'thrash'],
      ['Abigail', 'abigail'],
      ['Apex', 'apex'],
      ['Night Swim', 'night-swim'],
    ],
  },
  {
    title: 'Continue Watching for Sambus',
    id: 'continue',
    movies: [
      ['Evil Dead Burn', 'evil-dead'],
      ['Dark Desire', 'dark-desire'],
      ['Fatal Seduction', 'fatal-seduction'],
      ['Black Clover', 'black-clover'],
      ['Too Hot to Handle', 'too-hot'],
      ['The Flash', 'flash'],
    ],
  },
  {
    title: 'Shows You Can Watch Forever',
    id: 'forever',
    movies: [
      ['The Mentalist', 'mentalist'],
      ['The Vampire Diaries', 'vampire-diaires'],
      ['The Good Doctor', 'good-doctor'],
      ['The Flash', 'flash-two'],
      ['Dexter', 'dexter'],
      ['Breaking Bad', 'breaking-bad'],
    ],
  },
  {
    title: 'Horror Films',
    id: 'horror',
    movies: [
      ['Krampus', 'krampus'],
      ['The Invitation', 'invitation'],
      ['Army of the Dead', 'army-dead'],
      ['Heart Eyes', 'heart-eyes'],
      ['The Elixir', 'elixir'],
      ['The Mummy', 'mummy'],
    ],
  },
]

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m16.5 16.5 4 4" />
    </svg>
  )
}

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

function MovieCard({ title, seed, rank, onSelect }) {
  const image = `https://picsum.photos/seed/${seed}/640/360`

  return (
    <article className="movie-card" onMouseEnter={() => onSelect(title)}>
      {rank && <span className="movie-rank">{rank}</span>}
      <img src={image} alt="" />
      <div className="movie-card-shade" />
      <strong>{title}</strong>
      <div className="movie-card-actions">
        <button type="button" aria-label={`Play ${title}`}>
          <PlayIcon />
        </button>
        <button type="button" aria-label={`Add ${title} to My List`}>
          +
        </button>
      </div>
    </article>
  )
}

function MovieRow({ row, onSelect }) {
  const scrollRow = (direction) => {
    const element = document.getElementById(row.id)
    element?.scrollBy({ left: direction * 690, behavior: 'smooth' })
  }

  return (
    <section className="movie-row">
      <h2>{row.title}</h2>
      <div className="movie-row-wrap">
        <button
          className="row-arrow row-arrow-left"
          type="button"
          aria-label={`Scroll ${row.title} left`}
          onClick={() => scrollRow(-1)}
        >
          ‹
        </button>
        <div className="movie-row-track" id={row.id}>
          {row.movies.map(([title, seed], index) => (
            <MovieCard
              key={title}
              title={title}
              seed={seed}
              rank={row.id === 'acclaimed' ? index + 1 : null}
              onSelect={onSelect}
            />
          ))}
        </div>
        <button
          className="row-arrow row-arrow-right"
          type="button"
          aria-label={`Scroll ${row.title} right`}
          onClick={() => scrollRow(1)}
        >
          ›
        </button>
      </div>
    </section>
  )
}

function MovieWebsite() {
  const [muted, setMuted] = useState(true)
  const [searchOpen, setSearchOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [showInfo, setShowInfo] = useState(false)
  const [selectedTitle, setSelectedTitle] = useState('FROM')

  return (
    <main className="movie-shell">
      <header className="movie-header">
        <a className="netflix-logo" href="#home" aria-label="Netflix home">
          NETNAIJA
        </a>

        <nav className="movie-nav" aria-label="Primary navigation">
          <a className="active" href="#home">Home</a>
          
          <Link to="/homepage"><a href="#acclaimed">Series</a></Link>
          <a href="#suspense">Films</a>
          <a href="#forever">Games</a>
          <a href="#continue">New &amp; Popular</a>
          <a href="#horror">My Netflix</a>
          <button type="button">More <span>⌄</span></button>
        </nav>

        <div className="movie-header-actions">
          <div className={`movie-search ${searchOpen ? 'is-open' : ''}`}>
            <button
              type="button"
              aria-label="Search"
              onClick={() => setSearchOpen((value) => !value)}
            >
              <SearchIcon />
            </button>
            {searchOpen && <input aria-label="Search titles" placeholder="Titles, people, genres" />}
          </div>
          <button className="icon-button" type="button" aria-label="Notifications">
            <BellIcon />
            <span className="notification-count">15</span>
          </button>
          <button
            className="profile-button"
            type="button"
            aria-label="Open profile menu"
            onClick={() => setProfileOpen((value) => !value)}
          >
            <span>☺</span>
            <i>⌄</i>
          </button>
          {profileOpen && (
            <div className="profile-menu">
              <button type="button">Manage Profiles</button>
              <button type="button">Account</button>
              <button type="button">Sign out</button>
            </div>
          )}
        </div>
      </header>

      <section className="hero-banner" id="home" style={{ '--hero-image': `url("${heroImage}")` }}>
        <div className="hero-vignette" />
        <div className="hero-copy">
          <p className="hero-kicker">N SERIES</p>
          <h1>FROM</h1>
          <p className="hero-meta">Series · Horror · 2022 · 3 Seasons · 18+</p>
          <p className="hero-description">
            A town traps everyone who enters. Survive the night, uncover the mystery,
            and find a way out before the darkness finds you.
          </p>
          <div className="hero-actions">
            <button type="button" onClick={() => setShowInfo(true)}>
              <PlayIcon />
              Play
            </button>
            <button className="secondary" type="button" onClick={() => setShowInfo(true)}>
              <span>ⓘ</span>
              More Info
            </button>
          </div>
        </div>

        <div className="hero-rating">
          <button type="button" onClick={() => setMuted((value) => !value)} aria-label="Toggle mute">
            {muted ? '♩' : '♪'}
          </button>
          <span>18+</span>
        </div>

        <div className="hero-badge">
          <span>Recently added</span>
          <strong>TOP<br />10</strong>
          <b>No. 5 in Series</b>
        </div>
      </section>

      <div className="movie-content">
        {rows.map((row) => (
          <MovieRow key={row.id} row={row} onSelect={setSelectedTitle} />
        ))}
      </div>

      {showInfo && (
        <div className="info-modal-backdrop" onClick={() => setShowInfo(false)}>
          <section className="info-modal" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" type="button" onClick={() => setShowInfo(false)}>×</button>
            <div className="modal-art" style={{ '--modal-image': `url("${heroImage}")` }}>
              <h2>{selectedTitle}</h2>
            </div>
            <div className="modal-body">
              <p className="modal-match">98% Match</p>
              <p>2022 · 3 Seasons · 18+</p>
              <p>
                A mysterious town traps everyone who enters. The residents struggle to
                survive the night while searching for a way home.
              </p>
            </div>
          </section>
        </div>
      )}
    </main>
  )
}

export default MovieWebsite
