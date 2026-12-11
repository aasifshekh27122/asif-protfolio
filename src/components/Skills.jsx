import { VscCode } from "react-icons/vsc";
import { SiPostman } from "react-icons/si";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaLinux,
  FaCodeBranch,
  FaRocket,
  FaDatabase,
  FaCode,
} from "react-icons/fa";

import {
  SiExpress,
  SiMongodb,
  SiMysql,
  SiVercel,
  SiRender,
  SiJsonwebtokens,
} from "react-icons/si";

function Skills() {
  const categories = [
    {
      title: "Frontend Development",
      subtitle: "Building responsive user interfaces",
      skills: [
        { name: "HTML5", icon: <FaHtml5 />, color: "text-orange-500" },
        { name: "CSS3", icon: <FaCss3Alt />, color: "text-blue-500" },
        { name: "JavaScript", icon: <FaJs />, color: "text-yellow-400" },
        { name: "React.js", icon: <FaReact />, color: "text-cyan-400" },
      ],
    },

    {
      title: "Backend Development",
      subtitle: "Building APIs and server-side applications",
      skills: [
        { name: "Node.js", icon: <FaNodeJs />, color: "text-green-500" },
        { name: "Express.js", icon: <SiExpress />, color: "text-gray-300" },
        { name: "MongoDB", icon: <SiMongodb />, color: "text-green-500" },
        { name: "SQL", icon: <SiMysql />, color: "text-blue-400" },
        { name: "REST APIs", icon: <FaCode />, color: "text-purple-400" },
        { name: "JWT Auth", icon: <SiJsonwebtokens />, color: "text-pink-400" },
      ],
    },

    {
      title: "Programming & Tools",
      subtitle: "Languages and development tools",
      skills: [
        { name: "Python", icon: <FaPython />, color: "text-yellow-400" },
        { name: "Git", icon: <FaGitAlt />, color: "text-orange-500" },
        { name: "GitHub", icon: <FaGithub />, color: "text-white" },
        { name: "VS Code", icon: <VscCode />, color: "text-blue-400" },
        { name: "Postman", icon: <SiPostman />, color: "text-orange-500" },
      ],
    },

    {
      title: "DevOps & Deployment",
      subtitle: "Development operations and deployment",
      skills: [
        { name: "Linux", icon: <FaLinux />, color: "text-yellow-400" },
        { name: "CI/CD", icon: <FaCodeBranch />, color: "text-purple-400" },
        { name: "Deployment", icon: <FaRocket />, color: "text-pink-400" },
        { name: "Vercel", icon: <SiVercel />, color: "text-white" },
        { name: "Render", icon: <SiRender />, color: "text-purple-400" },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="relative mx-auto max-w-7xl overflow-hidden px-6 py-28"
    >
      {/* Background Glow */}
      <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-purple-600/10 blur-[120px]" />

      {/* Heading */}
      <div className="relative z-10 mb-16">
        <p className="mb-5 text-sm font-semibold tracking-[4px] text-purple-400">
          02 / MY TOOLKIT
        </p>

        <h2 className="text-4xl font-bold text-white md:text-5xl">
          Technologies I<span className="text-purple-400"> Work With.</span>
        </h2>

        <p className="mt-5 max-w-2xl leading-8 text-gray-400">
          My technical skills include Full Stack Development, programming
          languages, development tools and DevOps fundamentals.
        </p>
      </div>

      {/* Skill Categories */}
      <div className="relative z-10 grid gap-8 md:grid-cols-2">
        {categories.map((category, index) => (
          <div
            key={category.title}
            className="group rounded-2xl border border-purple-400/20 bg-[#15101e] p-7 transition duration-300 hover:-translate-y-2 hover:border-purple-400/60 hover:shadow-xl hover:shadow-purple-900/20"
          >
            <div className="mb-7">
              <h3 className="text-xl font-bold text-white transition group-hover:text-purple-400">
                {category.title}
              </h3>

              <p className="mt-2 text-sm text-gray-500">{category.subtitle}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center gap-3 rounded-xl border border-purple-400/20 bg-[#21182c] px-4 py-3 transition duration-300 hover:scale-105 hover:border-purple-400/60 hover:bg-purple-500/10"
                >
                  <span className={`text-2xl ${skill.color}`}>
                    {skill.icon}
                  </span>

                  <span className="text-sm font-medium text-gray-200">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
