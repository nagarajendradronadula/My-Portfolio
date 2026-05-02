import { MdOutlineMail } from "react-icons/md";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import EmailForm from "./EmailForm/email";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

const Footer = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <footer id="contact" className="contact-section" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-heading">
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <div className="accent-line" />
          <p className="section-subtitle">
            Let&apos;s collaborate — feel free to reach out!
          </p>
        </motion.div>

        <motion.div
          className="contact-grid"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="contact-info">
            <h3>
              Let&apos;s build something{" "}
              <span className="gradient-text">amazing</span> together
            </h3>
            <p>
              I&apos;m always open to discussing new projects, creative ideas,
              or opportunities to be part of your vision.
            </p>

            <a href="mailto:nagarajendra432@gmail.com" className="contact-link">
              <div className="contact-link-icon">
                <MdOutlineMail />
              </div>
              <div className="contact-link-text">
                <span>Email</span>
                <p>nagarajendra432@gmail.com</p>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/nagarajendradronadula/"
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              <div className="contact-link-icon">
                <FaLinkedin />
              </div>
              <div className="contact-link-text">
                <span>LinkedIn</span>
                <p>nagarajendradronadula</p>
              </div>
            </a>

            <a
              href="https://github.com/nagarajendradronadula"
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              <div className="contact-link-icon">
                <FaGithub />
              </div>
              <div className="contact-link-text">
                <span>GitHub</span>
                <p>nagarajendradronadula</p>
              </div>
            </a>
          </div>

          <EmailForm />
        </motion.div>
      </div>

      <div className="footer-bar">
        Made with ❤️ by <strong>D.N.R</strong> · {new Date().getFullYear()}
      </div>
    </footer>
  );
};

export default Footer;
