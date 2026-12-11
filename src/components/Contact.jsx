import { FaEnvelope, FaArrowRight, FaRegCopy } from "react-icons/fa";

function Contact() {
  const email = "aasifshekh.27.122@gmail.com";

  return (
    <section id="contact" className="relative mx-auto max-w-7xl px-6 py-24">
      <div className="relative overflow-hidden rounded-3xl border border-purple-400/30 bg-linear-to-br from-[#251033] via-[#180c24] to-[#100819] px-6 py-20 text-center shadow-2xl shadow-purple-900/20 md:px-16">
        {/* Background Effects */}
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-purple-600/20 blur-[100px]" />
        <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-fuchsia-600/20 blur-[100px]" />

        {/* Content */}
        <div className="relative z-10 animate-[fadeUp_1s_ease-out]">
          <p className="mb-6 text-sm font-semibold tracking-[4px] text-purple-400">
            05 / CONTACT ME
          </p>

          <h2 className="text-4xl font-bold text-white md:text-6xl">
            Let's Connect,
            <br />
            <span className="bg-linear-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
              I'm Asif Sheikh.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            I'm looking for opportunities as a Software Developer and DevOps
            Engineer. Let's discuss ideas, projects and opportunities to work
            together.
          </p>

          {/* Email Card */}
          <div className="mx-auto mt-10 flex max-w-xl flex-col items-center justify-between gap-5 rounded-2xl border border-purple-400/30 bg-white/5 p-5 backdrop-blur-md sm:flex-row">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/20 text-xl text-purple-300">
                <FaEnvelope />
              </div>

              <div className="text-left">
                <p className="text-xs text-gray-400">Email Me</p>
                <p className="mt-1 break-all font-medium text-white">{email}</p>
              </div>
            </div>

            <button
              onClick={() => navigator.clipboard.writeText(email)}
              className="flex items-center gap-2 rounded-full border border-purple-400/40 px-5 py-3 text-sm text-purple-300 transition hover:bg-purple-500/20"
            >
              <FaRegCopy /> Copy
            </button>
          </div>

          {/* Contact Button */}
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=aasifshekh.27.122@gmail.com&su=Portfolio%20Contact"
            target="_blank"
            rel="noreferrer"
            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-linear-to-r from-purple-500 to-fuchsia-500 px-9 py-4 font-bold text-white shadow-lg shadow-purple-500/30 transition duration-300 hover:-translate-y-2 hover:shadow-purple-500/50"
          >
            Contact Me
            <FaArrowRight className="transition group-hover:translate-x-2" />
          </a>

          <p className="mt-8 text-sm text-gray-500">
            Thank you for visiting my portfolio.
          </p>

          <p className="mt-3 text-lg font-semibold text-purple-300">
            — Asif Sheikh
          </p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
