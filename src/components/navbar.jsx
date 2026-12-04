import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { Link } from "react-router-dom";

const navLinks = [
  { label: "ABOUT", href: "/#about" },
  { label: "SKILLS", href: "/#skills" },
  { label: "PROJECTS", href: "/#projects" },
  { label: "EDUCATION", href: "/#education" },
  { label: "CONTACT", href: "/#contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-transparent relative z-[100]">
      <div className="flex items-center justify-between h-16 sm:h-20">
        <div className="flex flex-shrink-0 items-center">
          <Link
            to="/"
            className="text-[#16f2b3] text-xl sm:text-2xl lg:text-3xl font-bold tracking-wide"
          >
            PRAVIN S
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-white hover:text-[#16f2b3] focus:outline-none border border-[#25213b] bg-[#11152c]"
        >
          {isOpen ? <HiX size={22} /> : <HiMenu size={22} />}
        </button>

        <ul className="hidden md:flex md:flex-row md:items-center md:space-x-1 text-sm">
          {navLinks.map((item) => (
            <li key={item.label}>
              <Link
                className="block px-3 lg:px-4 py-2 no-underline outline-none hover:no-underline"
                to={item.href}
              >
                <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">
                  {item.label}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {isOpen && (
        <ul className="md:hidden flex flex-col gap-1 pb-4 pt-2 px-2 border-t border-[#25213b] bg-[#0d1224]/95 backdrop-blur-sm rounded-b-lg shadow-xl">
          {navLinks.map((item) => (
            <li key={item.label}>
              <Link
                className="block px-4 py-2.5 text-sm text-white transition-colors duration-300 hover:text-[#16f2b3] hover:bg-[#1a1443]/40 rounded-md no-underline"
                to={item.href}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
