import {
  FaCss3, FaHtml5, FaJs, FaNodeJs, FaReact, FaJava, FaPython, FaGithub, FaAws,
} from "react-icons/fa";
import {
  SiExpress, SiMysql, SiMongodb, SiTailwindcss, SiRedux, SiTypescript,
  SiNextdotjs, SiPostgresql, SiGooglecloud, SiTwilio, SiFastapi,
} from "react-icons/si";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

const skills = [
  { Icon: FaJava, name: "Java", color: "#007396" },
  { Icon: SiTypescript, name: "TypeScript", color: "#3178C6" },
  { Icon: FaJs, name: "JavaScript", color: "#F7DF1E" },
  { Icon: FaPython, name: "Python", color: "#306998" },
  { Icon: FaReact, name: "React.js", color: "#61DAFB" },
  { Icon: SiNextdotjs, name: "Next.js", color: "#FFFFFF" },
  { Icon: FaNodeJs, name: "Node.js", color: "#339933" },
  { Icon: SiExpress, name: "Express.js", color: "#FFFFFF" },
  { Icon: SiFastapi, name: "FastAPI", color: "#009688" },
  { Icon: SiMongodb, name: "MongoDB", color: "#47A248" },
  { Icon: SiPostgresql, name: "PostgreSQL", color: "#336791" },
  { Icon: SiMysql, name: "MySQL", color: "#4479A1" },
  { Icon: FaHtml5, name: "HTML5", color: "#E34F26" },
  { Icon: FaCss3, name: "CSS3", color: "#1572B6" },
  { Icon: SiTailwindcss, name: "Tailwind", color: "#06B6D4" },
  { Icon: SiRedux, name: "Redux", color: "#764ABC" },
  { Icon: SiTwilio, name: "Twilio", color: "#F22F46" },
  { Icon: SiGooglecloud, name: "GCP", color: "#4285F4" },
  { Icon: FaAws, name: "AWS", color: "#FF9900" },
  { Icon: FaGithub, name: "GitHub", color: "#FFFFFF" },
];

const Skills = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="skills" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-heading">
            My <span className="gradient-text">Skillset</span>
          </h2>
          <div className="accent-line" />
          <p className="section-subtitle">Technologies I work with</p>
        </motion.div>

        <div className="skills-grid">
          {skills.map(({ Icon, name, color }, idx) => (
            <motion.div
              className="skill-tile"
              key={name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
            >
              <Icon color={color} size={42} />
              <p>{name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
