import { useState } from "react";
import { FaHeartbeat, FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Services", link: "#services" },
    { name: "Doctors", link: "#doctors" },
    { name: "Contact", link: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md shadow-sm z-50">
      <div className="w-full flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 sm:h-20 relative">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-3xl bg-violet-600 flex items-center justify-center text-white">
            <FaHeartbeat size={20} />
          </div>

          <h2 className="text-lg sm:text-2xl font-bold text-slate-900">MediCare</h2>
        </div>

        <nav className="hidden md:flex items-center gap-8 lg:gap-12">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.link}
              className="text-gray-700 hover:text-violet-600 font-medium transition duration-300"
            >
              {item.name}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden sm:inline-flex bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 lg:px-6 lg:py-3 rounded-full font-semibold transition duration-300"
        >
          Get Started
        </a>

        <button
          className="md:hidden p-2 rounded-full text-slate-700"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation"
        >
          {isMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>

        {isMenuOpen && (
          <nav className="absolute top-full left-0 w-full bg-white/95 shadow-xl hover:shadow-2xl border-t border-gray-100 md:hidden">
            <div className="flex flex-col px-4 py-4 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.link}
                  className="text-gray-700 hover:text-violet-600 font-medium transition duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-violet-600 text-white px-4 py-2 rounded-full font-semibold mt-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Get Started
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

export default Navbar;