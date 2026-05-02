import AboutImg from "../../assets/about-removebg-preview.png";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const About = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  return (
    <section id="about" className="about-section" ref={ref}>
      <div className="section-container">
        <motion.div variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"}>
          <h2 className="section-heading">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="accent-line" />
          <p className="section-subtitle">Get to know who I am</p>
        </motion.div>

        <motion.div
          className="about-grid glass-card"
          style={{ padding: "2.5rem" }}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          transition={{ delay: 0.2 }}
        >
          <div className="about-avatar">
            <img src={AboutImg} alt="About D.N.R" />
          </div>

          <div className="about-text">
            <h3>
              Naga Rajendra Dronadula{" "}
              <span style={{ color: "var(--text-muted)", fontWeight: 400, fontSize: "1rem" }}>
                aka D.N.R
              </span>
            </h3>
            <p>
              Results-driven Full Stack Developer with professional experience building
              and shipping production-grade web applications across the MERN stack and
              Next.js ecosystem. Currently working as a Junior Software Developer at
              BREWCODE Technologies, contributing to client-facing products, AI-powered
              voice agents, and real-time video calling systems.
            </p>
            <p style={{ marginTop: "1rem" }}>
              Proven track record delivering complete end-to-end systems — from RESTful
              API design and backend middleware to responsive, component-driven UIs and
              AI-powered platforms. Hands-on experience with WebRTC, AI voice agent
              infrastructure (RAG, MCP, Twilio), cloud deployments (GCP, AWS), and
              workflow automation. Comfortable collaborating in Agile environments and
              continuously expanding expertise in cloud infrastructure and modern AI tooling.
            </p>

            <div className="about-stats">
              <div className="stat-item">
                <div className="stat-number gradient-text">7+</div>
                <div className="stat-label">Projects</div>
              </div>
              <div className="stat-item">
                <div className="stat-number gradient-text">20+</div>
                <div className="stat-label">Technologies</div>
              </div>
              <div className="stat-item">
                <div className="stat-number gradient-text">SDE</div>
                <div className="stat-label">@ BREWCODE</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
