import Hero from "./components/Hero";
import NavBar from "./components/Navbar";
import Features from "./components/Features";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="relative min-h-screen w-screen overflow-x-hidden">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <NavBar />
      <div id="main-content">
        <Hero />
        <Features />
        <About />
        <Contact />
      </div>
      <Footer />
    </main>
  );
}

export default App;
