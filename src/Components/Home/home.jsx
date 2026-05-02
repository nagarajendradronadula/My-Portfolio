import profileImage from "../../assets/IMG_20250512_034130-removebg-preview.png";
import Resume from "../../assets/DNR-RESUME.pdf";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import { useState, useEffect } from "react";

const roles = [
  "Full Stack Developer",
  "MERN Stack Engineer",
  "React.js Developer",
  "Backend Developer",
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: "easeOut" },
  }),
};

const Home = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && text === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && text === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timeout = setTimeout(
        () => {
          setText(
            isDeleting
              ? currentRole.substring(0, text.length - 1)
              : currentRole.substring(0, text.length + 1)
          );
        },
        isDeleting ? 40 : 80
      );
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  return (
    <section id="home" className="hero">
      <div className="hero-inner">
        <div className="hero-content">
          <motion.div
            className="status-badge"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            <span className="status-dot" />
            Available for opportunities
          </motion.div>

          <motion.p
            className="hero-greeting"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            className="hero-name"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
          >
            Naga Rajendra{" "}
            <span className="gradient-text">Dronadula</span>
          </motion.h1>

          <motion.p
            className="hero-title"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
          >
            <span>{text}</span>
            <span className="typing-cursor" />
          </motion.p>

          <motion.div
            className="hero-cta-group"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={4}
          >
            <a href={Resume} target="_blank" rel="noreferrer" className="btn-primary">
              View Resume
            </a>
            <a href="#contact" className="btn-outline">
              Get in Touch
            </a>
          </motion.div>

          <motion.div
            className="hero-socials"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={5}
          >
            <a
              href="https://github.com/nagarajendradronadula"
              target="_blank"
              rel="noreferrer"
              className="social-icon"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/nagarajendradronadula/"
              target="_blank"
              rel="noreferrer"
              className="social-icon"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="mailto:nagarajendra432@gmail.com"
              className="social-icon"
              aria-label="Email"
            >
              <MdOutlineMail />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-image-wrapper"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="hero-image-ring">
            <img src={profileImage} alt="Naga Rajendra Dronadula" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
