function About() {
  const highlights = [
    {
      icon: "💻",
      title: "Full Stack Development",
      description:
        "Building responsive web applications using React, Node.js, Express.js and MongoDB.",
    },
    {
      icon: "⚙️",
      title: "DevOps & Deployment",
      description:
        "Working with Linux, Git, CI/CD fundamentals and application deployment.",
    },
    {
      icon: "🚀",
      title: "Practical Experience",
      description:
        "Completed DevOps internships at Pedesta Techno World and Zeetron, with hands-on project experience.",
    },
  ];

  return (
    <section
      id="about"
      className="relative mx-auto max-w-7xl overflow-hidden px-6 py-28"
    >
      {/* Background Glow */}
      <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-purple-600/10 blur-[120px]" />

      {/* Heading */}
      <div className="relative z-10">
        <p className="mb-5 text-sm font-semibold tracking-[4px] text-purple-400">
          01 / ABOUT ME
        </p>

        <h2 className="text-4xl font-bold text-white md:text-5xl">
          Turning Ideas Into
          <span className="text-purple-400"> Digital Reality.</span>
        </h2>
      </div>

      {/* About Content */}
      <div className="relative z-10 mt-12 grid gap-12 md:grid-cols-2">
        {/* Left Content */}
        <div>
          <p className="text-lg leading-9 text-gray-400">
            I'm <span className="font-semibold text-white">Asif Sheikh</span>, a
            final-year B.Tech Computer Science student graduating in 2027. I'm
            passionate about Full Stack Development and DevOps.
          </p>

          <p className="mt-5 text-lg leading-9 text-gray-400">
            I enjoy building responsive web applications, developing REST APIs,
            working with databases and exploring deployment automation. I have
            hands-on experience with MERN Stack technologies and DevOps
            fundamentals.
          </p>

          <p className="mt-5 text-lg leading-9 text-gray-400">
            My goal is to continuously improve my technical skills and build
            reliable, scalable solutions to real-world problems.
          </p>

          {/* Education Badge */}
          <div className="mt-8 inline-flex items-center gap-3 rounded-xl border border-purple-400/20 bg-purple-500/10 px-5 py-4">
            <span className="text-2xl">🎓</span>
            <div>
              <p className="text-sm font-semibold text-white">
                B.Tech Computer Science
              </p>
              <p className="text-xs text-gray-400">Graduating in 2027</p>
            </div>
          </div>
        </div>

        {/* Right Highlight Cards */}
        <div className="flex flex-col gap-5">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-purple-400/20 bg-[#15101e] p-6 transition duration-300 hover:-translate-y-2 hover:border-purple-400/60 hover:shadow-xl hover:shadow-purple-900/20"
            >
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-3xl transition duration-300 group-hover:scale-110">
                  {item.icon}
                </div>

                <div>
                  <h3 className="mb-2 text-lg font-semibold text-white transition group-hover:text-purple-400">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-7 text-gray-400">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
