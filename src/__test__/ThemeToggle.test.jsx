import { render, screen, fireEvent } from "@testing-library/react";
import ThemeToggle from "../components/theme/ThemeToggle";

beforeEach(() => {
  localStorage.clear();
  document.documentElement.setAttribute("data-theme", "dark");
});

test("switches between dark and light and remembers the choice", () => {
  render(<ThemeToggle />);

  const button = screen.getByRole("button", { name: /switch to light theme/i });
  fireEvent.click(button);
  expect(document.documentElement.getAttribute("data-theme")).toBe("light");
  expect(localStorage.getItem("theme")).toBe("light");

  fireEvent.click(screen.getByRole("button", { name: /switch to dark theme/i }));
  expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  expect(localStorage.getItem("theme")).toBe("dark");
});

test("starts from the theme already set on <html>", () => {
  document.documentElement.setAttribute("data-theme", "light");
  render(<ThemeToggle />);
  expect(
    screen.getByRole("button", { name: /switch to dark theme/i })
  ).toBeInTheDocument();
});
