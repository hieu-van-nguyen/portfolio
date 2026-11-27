import { render, act } from "@testing-library/react";
import useRevealOnScroll from "../hooks/useRevealOnScroll";

let observed;
let trigger;

class FakeIntersectionObserver {
  constructor(callback) {
    observed = [];
    trigger = (el) => callback([{ target: el, isIntersecting: true }]);
  }
  observe(el) {
    observed.push(el);
  }
  unobserve(el) {
    observed = observed.filter((x) => x !== el);
  }
  disconnect() {
    observed = [];
  }
}

const Page = () => {
  useRevealOnScroll();
  return (
    <>
      <section id="one">
        <div className="container">
          <article>A</article>
          <article>B</article>
        </div>
      </section>
      <section id="two" />
    </>
  );
};

const onScreen = (ids) => {
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function () {
    const visible = ids.includes(this.id);
    return { top: visible ? 0 : 2000, bottom: visible ? 500 : 2500 };
  });
};

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

test("hides off-screen sections, reveals them on scroll, then cleans up", () => {
  onScreen([]);
  const { container } = render(<Page />);
  const one = container.querySelector("#one");
  const items = one.querySelectorAll("article");

  expect(one).toHaveClass("reveal");
  expect(observed).toContain(one);

  act(() => trigger(one));
  expect(one).toHaveClass("reveal", "is-revealed");
  expect(items[1].style.getPropertyValue("--reveal-index")).toBe("1");
  expect(observed).not.toContain(one);

  act(() => vi.advanceTimersByTime(2000));
  expect(one).not.toHaveClass("reveal");
  expect(one).not.toHaveClass("is-revealed");
  expect(items[1].style.getPropertyValue("--reveal-index")).toBe("");
});

test("leaves sections that are already on screen alone", () => {
  onScreen(["one"]);
  const { container } = render(<Page />);

  expect(container.querySelector("#one")).not.toHaveClass("reveal");
  expect(container.querySelector("#two")).toHaveClass("reveal");
});

test("does nothing when the visitor prefers reduced motion", () => {
  onScreen([]);
  vi.stubGlobal("matchMedia", (q) => ({ matches: q.includes("reduce") }));
  const { container } = render(<Page />);

  expect(container.querySelector("#one")).not.toHaveClass("reveal");
  expect(observed).toHaveLength(0);
});
