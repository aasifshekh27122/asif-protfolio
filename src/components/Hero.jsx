function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto grid min-h-650px max-w-7xl items-center gap-12 overflow-hidden px-6 py-20 md:grid-cols-2"
    >
      {/* Background Glow */}
      <div className="absolute right-10 top-20 h-80 w-80 rounded-full bg-purple-600/20 blur-[120px]" />

      {/* LEFT CONTENT */}
      <div className="relative z-10 hero-text">
        <div className="mb-7 inline-block rounded-full border border-purple-400/40 bg-purple-500/10 px-5 py-3 text-sm text-purple-300">
          ✨ Hello, I'm Asif
        </div>

        <p className="mb-3 text-xs font-semibold tracking-[4px] text-purple-400">
          SOFTWARE DEVELOPER & DEVOPS ENGINEER
        </p>

        <h1 className="font-serif text-6xl font-bold text-white md:text-8xl">
          Asif
          <span className="text-purple-500"> Sheikh.</span>
        </h1>

        <h2 className="mt-6 text-2xl font-medium text-gray-200 md:text-3xl">
          Full Stack Developer
          <br />
          <span className="text-purple-400">& DevOps Engineer</span>
        </h2>

        <p className="mt-6 max-w-lg leading-8 text-gray-400">
          I am a final-year Computer Science student specializing in MERN Stack
          Development and DevOps. I enjoy building responsive web applications,
          developing backend systems and exploring deployment automation.
        </p>

        {/* BUTTONS */}
        <div className="mt-9 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-full bg-linear-to-r from-purple-600 to-fuchsia-500 px-7 py-4 font-semibold text-white shadow-lg shadow-purple-500/30 transition duration-300 hover:-translate-y-2 hover:shadow-purple-500/50"
          >
            Explore My Work →
          </a>

          <a
            href="#contact"
            className="rounded-full border border-purple-400 px-7 py-4 font-semibold text-purple-300 transition duration-300 hover:-translate-y-1 hover:bg-purple-500 hover:text-white"
          >
            Let's Connect ♡
          </a>
          <a
            href="/resume.pdf"
            download="Asif_Sheikh_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-purple-400 px-7 py-4 font-semibold text-white transition duration-300 hover:-translate-y-2 hover:bg-purple-500 hover:shadow-lg hover:shadow-purple-500/30"
          >
            ↓ Download Resume
          </a>
        </div>

        {/* SOCIAL ICONS */}
        <div className="mt-10 flex items-center gap-6">
          {/* GitHub */}
          <a
            href="https://github.com/aasifshekh27122"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-gray-400 transition duration-300 hover:-translate-y-1 hover:text-purple-400"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
              <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.21 1.16-2.99-.12-.28-.5-1.42.11-2.95 0 0 .95-.3 3.08 1.14a10.7 10.7 0 0 1 5.6 0c2.14-1.44 3.08-1.14 3.08-1.14.61 1.53.23 2.67.12 2.95.72.78 1.15 1.77 1.15 2.99 0 4.3-2.61 5.25-5.1 5.53.4.34.76 1.02.76 2.06v3.08c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
            </svg>
          </a>

          {/* LinkedIn */}
          <a
            href="#contact"
            aria-label="LinkedIn"
            className="text-gray-400 transition duration-300 hover:-translate-y-1 hover:text-blue-400"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
              <path d="M20.45 2H3.55C2.7 2 2 2.67 2 3.5v17c0 .83.7 1.5 1.55 1.5h16.9c.85 0 1.55-.67 1.55-1.5v-17c0-.83-.7-1.5-1.55-1.5ZM8.1 18.7H5.05V9.9H8.1v8.8ZM6.58 8.7a1.77 1.77 0 1 1 0-3.54 1.77 1.77 0 0 1 0 3.54Zm12.13 10h-3.04v-4.28c0-1.02-.02-2.33-1.42-2.33-1.42 0-1.64 1.1-1.64 2.25v4.36H9.57V9.9h2.92v1.2h.04c.4-.7 1.37-1.42 2.82-1.42 3.02 0 3.58 1.98 3.58 4.55v4.47Z" />
            </svg>
          </a>

          {/* Instagram */}
          <a
            href="#contact"
            aria-label="Instagram"
            className="text-gray-400 transition duration-300 hover:-translate-y-1 hover:text-pink-400"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-6 w-6"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </div>
      </div>

      {/* RIGHT SIDE PHOTO */}
      <div className="relative flex items-center justify-center hero-photo">
        {/* Purple Glow */}
        <div className="absolute h-72 w-72 rounded-full bg-purple-600/30 blur-[90px] md:h-96 md:w-96" />

        {/* Photo */}
        <div className="relative h-72 w-72 rounded-full border-2 border-purple-400 p-2 shadow-[0_0_50px_#9333ea70] md:h-96 md:w-96">
          <img
            src="/asif.png"
            alt="Asif Sheikh"
            className="h-full w-full rounded-full border-4 border-white/20 object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
