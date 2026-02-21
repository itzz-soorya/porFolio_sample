import { useState, useEffect } from 'react'

const GITHUB_USERNAME = 'itzz-soorya'

const LANG_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  Shell: '#89e051',
  Dart: '#00B4AB',
  Vue: '#41b883',
  Rust: '#dea584',
  Go: '#00ADD8',
  Jupyter: '#DA5B0B',
}

export default function GitHub() {
  const [profile, setProfile] = useState(null)
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`).then((r) =>
        r.ok ? r.json() : Promise.reject()
      ),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`
      ).then((r) => (r.ok ? r.json() : Promise.reject())),
    ])
      .then(([user, repos]) => {
        setProfile(user)
        setRepos(Array.isArray(repos) ? repos : [])
        setLoading(false)
      })
      .catch(() => {
        setError(true)
        setLoading(false)
      })
  }, [])

  return (
    <section id="github" className="section">
      <div className="section-inner">
        <h2 className="section-title">GitHub</h2>
        <p className="section-subtitle">
          My open-source contributions and repositories
        </p>

        {loading && (
          <div className="loading-spinner">Loading GitHub data...</div>
        )}

        {error && !loading && (
          <div className="loading-spinner">
            <p>Could not load GitHub data.</p>
            <p style={{ marginTop: '0.5rem' }}>
              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--coral)' }}
              >
                Visit my GitHub profile →
              </a>
            </p>
          </div>
        )}

        {!loading && !error && profile && (
          <>
            {/* Profile card */}
            <div className="github-profile">
              <img
                src={profile.avatar_url}
                alt={profile.name || GITHUB_USERNAME}
                className="github-avatar"
              />
              <div className="github-info">
                <h3>{profile.name || GITHUB_USERNAME}</h3>
                {profile.bio && <p className="bio">{profile.bio}</p>}
                <div className="github-meta">
                  <span>
                    <strong>{profile.public_repos}</strong> Repos
                  </span>
                  <span>
                    <strong>{profile.followers}</strong> Followers
                  </span>
                  <span>
                    <strong>{profile.following}</strong> Following
                  </span>
                </div>
              </div>
            </div>

            {/* Repos grid */}
            <div className="repos-grid">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="repo-card"
                >
                  <h4>{repo.name}</h4>
                  <p>{repo.description || 'No description provided.'}</p>
                  <div className="repo-meta">
                    {repo.language && (
                      <span>
                        <span
                          className="lang-dot"
                          style={{
                            backgroundColor:
                              LANG_COLORS[repo.language] || '#888',
                          }}
                        />
                        {repo.language}
                      </span>
                    )}
                    {repo.stargazers_count > 0 && (
                      <span>⭐ {repo.stargazers_count}</span>
                    )}
                    {repo.forks_count > 0 && (
                      <span>🍴 {repo.forks_count}</span>
                    )}
                  </div>
                </a>
              ))}
            </div>

            <div className="github-footer-link">
              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                View all repositories on GitHub →
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
