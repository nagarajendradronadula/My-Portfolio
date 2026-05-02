import { useState } from "react";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

const colors = ["red", "green", "blue", "yellow"];
const colorClass = { red: "btn-red", green: "btn-green", blue: "btn-blue", yellow: "btn-yellow" };

const SimonGame = () => {
  const [sequence, setSequence] = useState([]);
  const [playerSequence, setPlayerSequence] = useState([]);
  const [isPlayerTurn, setIsPlayerTurn] = useState(false);
  const [isGameActive, setIsGameActive] = useState(false);
  const [message, setMessage] = useState("Press Start to Play");
  const [level, setLevel] = useState(0);

  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  const startGame = () => {
    setSequence([]);
    setPlayerSequence([]);
    setIsGameActive(true);
    setMessage("Watch the sequence...");
    setLevel(1);
    generateNextStep([]);
  };

  const stopGame = () => {
    setSequence([]);
    setPlayerSequence([]);
    setIsGameActive(false);
    setIsPlayerTurn(false);
    setMessage("Game Stopped. Press Start to Play Again.");
    setLevel(0);
  };

  const generateNextStep = (currentSequence) => {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    const newSequence = [...currentSequence, randomColor];
    setSequence(newSequence);
    setPlayerSequence([]);
    setIsPlayerTurn(false);
    playSequence(newSequence);
  };

  const playSequence = (newSequence) => {
    let i = 0;
    const interval = setInterval(() => {
      highlightColor(newSequence[i]);
      i++;
      if (i >= newSequence.length) {
        clearInterval(interval);
        setTimeout(() => {
          setIsPlayerTurn(true);
          setMessage(`Level ${newSequence.length}: Your Turn!`);
        }, 500);
      }
    }, 800);
  };

  const highlightColor = (color) => {
    const btn = document.getElementById(`simon-${color}`);
    if (btn) {
      btn.classList.add("active");
      setTimeout(() => btn.classList.remove("active"), 400);
    }
  };

  const handleColorClick = (color) => {
    if (!isPlayerTurn || !isGameActive) return;
    const updated = [...playerSequence, color];
    setPlayerSequence(updated);

    if (updated.join("") !== sequence.slice(0, updated.length).join("")) {
      setMessage("Wrong! Game Over!");
      stopGame();
      return;
    }

    if (updated.length === sequence.length) {
      setMessage("Correct! Next round...");
      setLevel((prev) => prev + 1);
      setIsPlayerTurn(false);
      setTimeout(() => generateNextStep(sequence), 800);
    }
  };

  return (
    <section id="fungame" className="simon-section" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-heading">
            Simon <span className="gradient-text">Game</span>
          </h2>
          <div className="accent-line" />
          <p className="section-subtitle">Take a break and test your memory</p>
        </motion.div>

        <motion.div
          className="glass-card"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <p className="game-message">{message}</p>
          {level > 0 && <p className="game-level">Level: {level}</p>}

          <div className="simon-board">
            {colors.map((color) => (
              <button
                key={color}
                id={`simon-${color}`}
                className={`simon-btn ${colorClass[color]}`}
                onClick={() => handleColorClick(color)}
              />
            ))}
          </div>

          <div className="simon-controls">
            <button className="simon-ctrl-btn simon-start" onClick={startGame}>
              Start
            </button>
            <button className="simon-ctrl-btn simon-stop" onClick={stopGame}>
              Stop
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SimonGame;
