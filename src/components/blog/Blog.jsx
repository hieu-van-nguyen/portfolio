import React, { useEffect, useState } from "react";
import { BsArrowRight } from "react-icons/bs";
import "./blog.css";

export const BLOG_URL = "https://www.dailycodingpractices.com/";
const POST_COUNT = 3;
// WordPress REST API. The site allows cross-origin GETs from the portfolio domain.
export const POSTS_API = `${BLOG_URL}wp-json/wp/v2/posts?per_page=${POST_COUNT}&_fields=id,date,link,title,excerpt`;

// WordPress returns titles and excerpts as HTML (entities, <p> tags, "[&hellip;]").
// Parse to plain text instead of injecting the HTML into the page.
const toText = (html) => {
  const doc = new DOMParser().parseFromString(html || "", "text/html");
  return (doc.body.textContent || "").replace(/\s*\[…\]\s*$/, "…").trim();
};

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error

  useEffect(() => {
    const controller = new AbortController();

    fetch(POSTS_API, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setPosts(
          data.map((post) => ({
            id: post.id,
            link: post.link,
            date: post.date,
            title: toText(post.title?.rendered),
            excerpt: toText(post.excerpt?.rendered),
          }))
        );
        setStatus("ready");
      })
      .catch((err) => {
        if (err.name !== "AbortError") setStatus("error");
      });

    return () => controller.abort();
  }, []);

  return (
    <section id="blog">
      <h5>Latest Writing</h5>
      <h2>Blog</h2>

      <div className="container blog__container" aria-busy={status === "loading"}>
        {status === "loading" &&
          Array.from({ length: POST_COUNT }, (_, i) => (
            <div key={i} className="blog__item blog__item--placeholder" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          ))}

        {status === "ready" &&
          posts.map(({ id, link, date, title, excerpt }) => (
            <article key={id} className="blog__item">
              <time dateTime={date}>{formatDate(date)}</time>
              <h3>
                <a href={link} target="_blank" rel="noopener noreferrer">
                  {title}
                </a>
              </h3>
              <p>{excerpt}</p>
            </article>
          ))}

        {status === "error" && (
          <p className="blog__error">
            Posts couldn't be loaded right now. You can read them on the blog.
          </p>
        )}
      </div>

      <div className="blog__cta">
        <a
          href={BLOG_URL}
          className="btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          Read all posts on Daily Coding Practices <BsArrowRight />
        </a>
      </div>
    </section>
  );
};

export default Blog;
