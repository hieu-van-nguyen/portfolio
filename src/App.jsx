import logo from "./logo.svg";
import "./App.css";
import Header from "./components/header/Header";
import Nav from "./components/nav/Nav";
import About from "./components/about/About";
import Experience from "./components/experience/Experience";
import Portfolio from "./components/portfolio/Portfolio";
import GitHub from "./components/github/GitHub";
import Blog from "./components/blog/Blog";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/Footer";
import ThemeToggle from "./components/theme/ThemeToggle";
import useRevealOnScroll from "./hooks/useRevealOnScroll";

function App() {
  useRevealOnScroll();

  return (
    <div>
      <ThemeToggle />
      <Header />
      <Nav />
      <About />
      <Experience />
      <Portfolio />
      <GitHub />
      <Blog />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
