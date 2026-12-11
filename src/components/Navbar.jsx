import { useState } from "react";

function Navbar() {
  const [menu, setMenu] = useState(false);

  const links = ["Home", "About", "Skills", "Projects", "Journey", "Contact"];

  return (
    <nav className="sticky top-0 z-50 border-b border-purple-300/10 bg-[#0b0412]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="#home" className="text-2xl font-bold tracking-wide">
          ASIF<span className="text-purple-400">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm text-gray-300 transition duration-300 hover:text-purple-400"
            >
              {link}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden rounded-full border border-purple-400 px-6 py-3 text-sm transition duration-300 hover:bg-purple-400 hover:text-black md:block"
        >
          Let's Talk ↗
        </a>

        <button onClick={() => setMenu(!menu)} className="text-2xl md:hidden">
          {menu ? "✕" : "☰"}
        </button>
      </div>

      {menu && (
        <div className="flex flex-col gap-5 border-t border-purple-400/20 bg-[#13091c] p-6 md:hidden">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenu(false)}
              className="text-gray-300 hover:text-purple-400"
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
