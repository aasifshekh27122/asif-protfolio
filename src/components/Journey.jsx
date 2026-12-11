function Journey() {
  const experiences = [
    {
      icon: "🎓",
      type: "EDUCATION",
      title: "B.Tech Computer Science",
      organization: "Shobhasaria Group of Institution, Sikar",
      duration: "2023 – 2027",
      description:
        "Currently pursuing final-year B.Tech in Computer Science and Engineering.",
    },
    {
      icon: "⚙️",
      type: "INTERNSHIP",
      title: "DevOps Intern",
      organization: "Regex Software",
      duration: "6 Months",
      description: "Practical exposure to DevOps fundamentals.",
    },
    {
      icon: "🚀",
      type: "INTERNSHIP",
      title: "Full Stack Intern",
      organization: "Zeetron Network",
      duration: "3 Months",
      description: "Hands-on learning experience in MERN STACK .",
    },
  ];

  return (
    <section id="journey" className="mx-auto max-w-7xl px-6 py-28">
      <p className="mb-5 text-sm font-semibold tracking-[4px] text-purple-400">
        04 / MY BACKGROUND
      </p>

      <h2 className="mb-5 text-4xl font-bold text-white md:text-5xl">
        Education &<span className="text-purple-400"> Experience.</span>
      </h2>

      <p className="mb-14 max-w-2xl leading-8 text-gray-400">
        My academic background and practical internship experiences have helped
        me develop my technical foundation.
      </p>

      <div className="grid gap-7 md:grid-cols-3">
        {experiences.map((item, index) => (
          <div
            key={index}
            className="group rounded-2xl border border-purple-400/20 bg-[#15101e] p-7 transition duration-500 hover:-translate-y-3 hover:border-purple-400/60 hover:shadow-xl hover:shadow-purple-900/20"
          >
            <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/10 text-3xl transition duration-300 group-hover:scale-110">
              {item.icon}
            </div>

            <p className="mb-3 text-xs font-semibold tracking-[3px] text-purple-400">
              {item.type}
            </p>

            <h3 className="mb-3 text-xl font-bold text-white group-hover:text-purple-400">
              {item.title}
            </h3>

            <p className="mb-5 text-sm leading-6 text-gray-400">
              {item.organization}
            </p>

            <span className="inline-block rounded-full bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
              {item.duration}
            </span>

            <p className="mt-5 text-sm leading-7 text-gray-500">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Journey;
