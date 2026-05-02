import Navbar from "./Components/Navbar/navbar.jsx";
import Home from "./Components/Home/home.jsx";
import About from "./Components/About/about.jsx";
import Experience from "./Components/Experience/experience.jsx";
import Skills from "./Components/Skills/skills.jsx";
import Projects from "./Components/Projects/projects.jsx";
import Footer from "./Components/Footer/footer.jsx";
import SimonGame from "./Components/SimonGame/simonGame.jsx";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

function App() {
  const [loading, setLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            className="loader-screen"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="loader-dots">
              <div className="loader-dot" />
              <div className="loader-dot" />
              <div className="loader-dot" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <>
          <div className="ambient-orbs">
            <div className="orb orb-1" />
            <div className="orb orb-2" />
            <div className="orb orb-3" />
          </div>

          <Navbar />
          <Home />
          <About />
          <Experience />
          <Skills />
          <SimonGame />
          <Projects />
          <Footer />

          <AnimatePresence>
            {showScrollTop && (
              <motion.button
                className="scroll-top-btn"
                onClick={scrollToTop}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                whileHover={{ scale: 1.1 }}
                aria-label="Scroll to top"
              >
                ↑
              </motion.button>
            )}
          </AnimatePresence>
        </>
      )}
    </>
  );
}

export default App;
