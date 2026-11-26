import React, { useEffect, useState } from "react";
import { BsArrowRight, BsStar, BsBoxArrowUpRight } from "react-icons/bs";
import { VscRepo } from "react-icons/vsc";
import "./github.css";

export const GITHUB_USER = "hieu-van-nguyen";
export const PROFILE_URL = `https://github.com/${GITHUB_USER}`;
// Public REST API: no token needed, CORS-enabled, 60 requests/hour per visitor IP.
export const REPOS_API = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`;

const REPO_COUNT = 6;
// Keep this at or above the real language count so the chips match the "Languages" tile.
const MAX_LANGUAGES = 10;
// Repos not worth featuring (this site itself).
const HIDDEN_REPOS = ["portfolio"];

// Cache the response per browser tab so reloads don't eat into the rate limit.
const CACHE_KEY = "github-repos";
const CACHE_MS = 60 * 60 * 1000;

const readCache = () => {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY));
    if (cached && Date.now() - cached.savedAt < CACHE_MS) return cached.repos;
  } catch {
    // Storage blocked or bad JSON: just fetch again.
  }
  return null;
};

const writeCache = (repos) => {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), repos }));
  } catch {
    // Storage blocked or full: fine, we'll fetch next time.
  }
};

const DAY_MS = 24 * 60 * 60 * 1000;

export const timeAgo = (iso, now = Date.now()) => {
  const days = Math.floor((now - new Date(iso).getTime()) / DAY_MS);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return months === 1 ? "1 month ago" : `${months} months ago`;
  const years = Math.floor(days / 365);
  return years === 1 ? "1 year ago" : `${years} years ago`;
};

// Turn the raw API list into what the section shows.
export const summarize = (rawRepos) => {
  const repos = rawRepos
    .filter((r) => !r.fork)
    .map((r) => ({
      id: r.id,
      name: r.name,
      url: r.html_url,
      homepage: r.homepage || "",
      description: r.description || "",
      language: r.language || "",
      stars: r.stargazers_count || 0,
      pushedAt: r.pushed_at,
    }))
    .sort((a, b) => new Date(b.pushedAt) - new Date(a.pushedAt));

  const languageCounts = {};
  repos.forEach(({ language }) => {
    if (language) languageCounts[language] = (languageCounts[language] || 0) + 1;
  });
  const languages = Object.entries(languageCounts)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name, count]) => ({ name, count }));

  return {
    repoCount: repos.length,
    languages,
    lastPushed: repos[0]?.pushedAt || null,
    recent: repos
      .filter((r) => !HIDDEN_REPOS.includes(r.name))
      .slice(0, REPO_COUNT),
  };
};

const GitHub = () => {
  const [summary, setSummary] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error

  useEffect(() => {
    const cached = readCache();
    if (cached) {
      setSummary(summarize(cached));
      setStatus("ready");
      return;
    }

    const controller = new AbortController();
    fetch(REPOS_API, {
      signal: controller.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        writeCache(data);
        setSummary(summarize(data));
        setStatus("ready");
      })
      .catch((err) => {
        if (err.name !== "AbortError") setStatus("error");
      });

    return () => controller.abort();
  }, []);

  return (
    <section id="github">
      <h5>Open Source</h5>
      <h2>On GitHub</h2>

      <div className="container github__container" aria-busy={status === "loading"}>
        {status === "loading" && (
          <div className="github__repos" aria-hidden="true">
            {Array.from({ length: REPO_COUNT }, (_, i) => (
              <div key={i} className="github__repo github__repo--placeholder">
                <span />
                <span />
              </div>
            ))}
          </div>
        )}

        {status === "error" && (
          <p className="github__error">
            GitHub activity couldn't be loaded right now. You can see it on the profile.
          </p>
        )}

        {status === "ready" && summary && (
          <>
            <dl className="github__stats">
              <div className="github__stat">
                <dt>Public repositories</dt>
                <dd>{summary.repoCount}</dd>
              </div>
              <div className="github__stat">
                <dt>Languages</dt>
                <dd>{summary.languages.length}</dd>
              </div>
              <div className="github__stat">
                <dt>Last active</dt>
                <dd>{summary.lastPushed ? timeAgo(summary.lastPushed) : "–"}</dd>
              </div>
            </dl>

            {summary.languages.length > 0 && (
              <ul className="github__languages" aria-label="Repositories by language">
                {summary.languages.slice(0, MAX_LANGUAGES).map(({ name, count }) => (
                  <li key={name}>
                    {name} <span>{count}</span>
                  </li>
                ))}
              </ul>
            )}

            <h3 className="github__subtitle">Recently updated</h3>
            <div className="github__repos">
              {summary.recent.map((repo) => (
                <article key={repo.id} className="github__repo">
                  <h4>
                    <VscRepo aria-hidden="true" />
                    <a href={repo.url} target="_blank" rel="noopener noreferrer">
                      {repo.name}
                    </a>
                  </h4>
                  {repo.description && <p>{repo.description}</p>}
                  <div className="github__repo-meta">
                    {repo.language && <span>{repo.language}</span>}
                    {repo.stars > 0 && (
                      <span>
                        <BsStar aria-label="Stars" /> {repo.stars}
                      </span>
                    )}
                    <span>Updated {timeAgo(repo.pushedAt)}</span>
                    {repo.homepage && (
                      <a
                        className="github__demo"
                        href={repo.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live demo <BsBoxArrowUpRight aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="github__cta">
        <a href={PROFILE_URL} className="btn" target="_blank" rel="noopener noreferrer">
          See all repositories on GitHub <BsArrowRight />
        </a>
      </div>
    </section>
  );
};

export default GitHub;
