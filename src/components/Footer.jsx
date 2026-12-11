function Footer() {
  return (
    <footer className="flex flex-col items-center justify-between gap-5 border-t border-purple-400/20 px-8 py-10 text-sm text-gray-400 md:flex-row">
      <h2 className="text-2xl font-bold text-white">
        ASIF<span className="text-purple-400">.</span>
      </h2>

      <p>Designed & Built by Asif Sheikh © 2026</p>

      <a href="#home" className="transition hover:text-purple-400">
        Back To Top ↑
      </a>
    </footer>
  );
}

export default Footer;
