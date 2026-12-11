import { FaGithub, FaExternalLinkAlt, FaReact, FaNodeJs } from "react-icons/fa";

import { SiMongodb, SiExpress, SiJsonwebtokens } from "react-icons/si";

function Projects() {
  const projects = [
    {
      number: "01",
      name: "HireTrack",
      type: "FULL STACK WEB APPLICATION",
      description:
        "A MERN Stack Job Application Tracking System that helps users manage and track their job applications with authentication and job management features.",

      image: "/hiretrack-preview.png",

      technologies: [
        { name: "React", icon: <FaReact /> },
        { name: "Node.js", icon: <FaNodeJs /> },
        { name: "Express", icon: <SiExpress /> },
        { name: "MongoDB", icon: <SiMongodb /> },
        { name: "JWT", icon: <SiJsonwebtokens /> },
      ],

      live: "https://hire-track-omega.vercel.app",

      github: "https://github.com/aasifshekh27122/HireTrack",
    },

    {
      number: "02",
      name: "E-Commerce Website",
      type: "FULL STACK E-COMMERCE APPLICATION",

      description:
        "A full-stack e-commerce application built to provide an online shopping experience using modern frontend and backend technologies.",

      image: "/ecommerce-preview.png",

      technologies: [
        { name: "React", icon: <FaReact /> },
        { name: "Node.js", icon: <FaNodeJs /> },
        { name: "Express", icon: <SiExpress /> },
        { name: "MongoDB", icon: <SiMongodb /> },
        { name: "JWT", icon: <SiJsonwebtokens /> },
      ],

      live: "",
      github: "",
    },
  ];

  return (
    <section
      id="projects"
      className="relative mx-auto max-w-7xl overflow-hidden px-6 py-28"
    >
      {/* Background Glow */}
      <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />

      {/* Heading */}
      <div className="relative z-10 mb-14">
        <p className="mb-5 text-sm font-semibold tracking-[4px] text-purple-400">
          03 / MY WORK
        </p>

        <h2 className="text-4xl font-bold text-white md:text-5xl">
          Featured <span className="text-purple-400">Projects.</span>
        </h2>

        <p className="mt-5 max-w-2xl leading-8 text-gray-400">
          Some of the projects I have developed using modern web technologies
          and full-stack development practices.
        </p>
      </div>

      {/* Project Cards */}
      <div className="relative z-10 grid gap-10 md:grid-cols-2">
        {projects.map((project) => (
          <div
            key={project.number}
            className="group overflow-hidden rounded-2xl border border-purple-400/20 bg-[#15101e] transition duration-500 hover:-translate-y-3 hover:border-purple-400/60 hover:shadow-[0_0_35px_#9333ea30]"
          >
            {/* Project Image */}
            <div className="relative h-64 overflow-hidden bg-[#21182c]">
              <img
                src={project.image}
                alt={`${project.name} website preview`}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-[#15101e] via-transparent to-transparent" />

              <span className="absolute left-5 top-5 rounded-full border border-purple-300/30 bg-black/60 px-4 py-2 text-xs font-semibold tracking-widest text-purple-300 backdrop-blur-md">
                PROJECT {project.number}
              </span>

              <span className="absolute bottom-5 left-5 text-xs font-semibold tracking-[2px] text-white">
                {project.type}
              </span>
            </div>

            {/* Project Details */}
            <div className="p-7">
              <h3 className="text-3xl font-bold text-white transition duration-300 group-hover:text-purple-400">
                {project.name}
              </h3>

              <p className="mt-4 min-h-20 leading-8 text-gray-400">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="my-7 flex flex-wrap gap-3">
                {project.technologies.map((tech) => (
                  <span
                    key={tech.name}
                    className="flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-300 transition hover:border-purple-400/60 hover:bg-purple-500/20"
                  >
                    {tech.icon}
                    {tech.name}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex flex-wrap items-center gap-6 border-t border-purple-400/10 pt-6">
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 font-semibold text-purple-400 transition hover:text-white"
                  >
                    Live Demo <FaExternalLinkAlt size={13} />
                  </a>
                ) : (
                  <span className="text-sm text-gray-500">
                    Live Demo coming soon
                  </span>
                )}

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 font-semibold text-gray-300 transition hover:text-purple-400"
                  >
                    <FaGithub size={19} /> GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
