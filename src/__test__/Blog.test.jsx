import { render, screen } from "@testing-library/react";
import Blog, { BLOG_URL } from "../components/blog/Blog";

afterEach(() => {
  vi.restoreAllMocks();
});

const mockFetch = (response) =>
  vi.spyOn(globalThis, "fetch").mockImplementation(() => response);

test("shows the latest posts as plain text with links", async () => {
  mockFetch(
    Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve([
          {
            id: 1,
            date: "2024-09-13T04:46:35",
            link: "https://www.dailycodingpractices.com/invert-binary-tree/",
            title: { rendered: "Invert Binary Tree &amp; More" },
            excerpt: { rendered: "<p>Binary trees are fundamental [&hellip;]</p>\n" },
          },
        ]),
    })
  );

  render(<Blog />);

  const link = await screen.findByRole("link", { name: "Invert Binary Tree & More" });
  expect(link).toHaveAttribute("href", "https://www.dailycodingpractices.com/invert-binary-tree/");
  expect(screen.getByText("Binary trees are fundamental…")).toBeInTheDocument();
  expect(screen.getByText("Sep 13, 2024")).toBeInTheDocument();
});

test("falls back to a link to the blog when posts can't load", async () => {
  mockFetch(Promise.resolve({ ok: false, status: 500 }));

  render(<Blog />);

  expect(await screen.findByText(/couldn't be loaded/i)).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: /read all posts/i })
  ).toHaveAttribute("href", BLOG_URL);
});
