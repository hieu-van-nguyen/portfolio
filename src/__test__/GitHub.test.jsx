import { render, screen, within } from "@testing-library/react";
import GitHub, { PROFILE_URL, summarize, timeAgo } from "../components/github/GitHub";

const NOW = new Date("2026-11-26T12:00:00Z").getTime();
const daysAgo = (n) => new Date(NOW - n * 24 * 60 * 60 * 1000).toISOString();

const repo = (id, name, language, pushedDaysAgo, extra = {}) => ({
  id,
  name,
  html_url: `https://github.com/hieu-van-nguyen/${name}`,
  language,
  pushed_at: daysAgo(pushedDaysAgo),
  stargazers_count: 0,
  fork: false,
  description: null,
  homepage: null,
  ...extra,
});

const sample = [
  repo(1, "portfolio", "JavaScript", 0),
  repo(2, "task-manager", "TypeScript", 3, {
    description: "Tasks with table and board views",
    homepage: "https://task-manager-f3136.web.app/",
    stargazers_count: 2,
  }),
  repo(3, "design-patterns", "Java", 10),
  repo(4, "some-fork", "Go", 1, { fork: true }),
  repo(5, "redis-cache", "JavaScript", 100),
];

beforeEach(() => {
  sessionStorage.clear();
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(NOW);
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

test("summarize skips forks, counts languages and hides this site's repo", () => {
  const s = summarize(sample);
  expect(s.repoCount).toBe(4);
  expect(s.languages).toEqual([
    { name: "JavaScript", count: 2 },
    { name: "Java", count: 1 },
    { name: "TypeScript", count: 1 },
  ]);
  expect(s.lastPushed).toBe(sample[0].pushed_at);
  expect(s.recent.map((r) => r.name)).toEqual(["task-manager", "design-patterns", "redis-cache"]);
});

test("timeAgo gives short relative dates", () => {
  expect(timeAgo(daysAgo(0), NOW)).toBe("today");
  expect(timeAgo(daysAgo(1), NOW)).toBe("yesterday");
  expect(timeAgo(daysAgo(12), NOW)).toBe("12 days ago");
  expect(timeAgo(daysAgo(65), NOW)).toBe("2 months ago");
  expect(timeAgo(daysAgo(400), NOW)).toBe("1 year ago");
});

test("renders stats, languages and recent repos", async () => {
  vi.mocked(fetch).mockResolvedValue({ ok: true, json: () => Promise.resolve(sample) });

  render(<GitHub />);

  const link = await screen.findByRole("link", { name: "task-manager" });
  expect(link).toHaveAttribute("href", "https://github.com/hieu-van-nguyen/task-manager");
  expect(screen.getByRole("link", { name: /live demo/i })).toHaveAttribute(
    "href",
    "https://task-manager-f3136.web.app/"
  );
  expect(screen.queryByRole("link", { name: "portfolio" })).not.toBeInTheDocument();

  expect(screen.getByText("Public repositories").nextSibling).toHaveTextContent("4");
  expect(screen.getByText("Last active").nextSibling).toHaveTextContent("today");
  const languages = screen.getByRole("list", { name: /by language/i });
  expect(within(languages).getAllByRole("listitem")[0]).toHaveTextContent("JavaScript 2");

  // The response is cached for the rest of the tab session.
  expect(JSON.parse(sessionStorage.getItem("github-repos")).repos).toHaveLength(5);
});

test("uses the cached response instead of calling the API again", async () => {
  sessionStorage.setItem("github-repos", JSON.stringify({ savedAt: NOW, repos: sample }));

  render(<GitHub />);

  expect(await screen.findByRole("link", { name: "design-patterns" })).toBeInTheDocument();
  expect(fetch).not.toHaveBeenCalled();
});

test("falls back to a profile link when GitHub can't be reached", async () => {
  vi.mocked(fetch).mockResolvedValue({ ok: false, status: 403 });

  render(<GitHub />);

  expect(await screen.findByText(/couldn't be loaded/i)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /see all repositories/i })).toHaveAttribute(
    "href",
    PROFILE_URL
  );
});
