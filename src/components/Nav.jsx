import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "/logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "#" },
    { name: "Testimonials", href: "#" },
    { name: "Team", href: "#" },
    { name: "Contact", href: "#" },
  ];

  return (
    <nav className="w-full bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        {/* Logo */}
        <section className="flex flex-row items-center gap-3 ">
          <img src={Logo} alt="logo" className="w-11" />
          <div className="flex flex-col items-start">
            <h1 className="font-young text-xl leading-7">Umar Ahmad</h1>
            <p className="font-outfit leading-4 text-blue-900">
              Business Consultant
            </p>
          </div>
        </section>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-outfit text-gray-700 transition hover:text-blue-900"
            >
              {link.name}
            </a>
          ))}
          <button className="rounded-lg border border-blue-900 px-5 py-2 font-outfit font-medium text-blue-900 transition hover:bg-blue-900 hover:text-white">
            Schedule a Call
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } overflow-hidden`}
      >
        <div className="flex flex-col items-center gap-5 py-5">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-outfit text-gray-700 transition hover:text-blue-900"
            >
              {link.name}
            </a>
          ))}
          <button className="rounded-lg border border-blue-900 px-5 py-2 font-outfit font-medium text-blue-900 transition hover:bg-blue-900 hover:text-white">
            Schedule a Call
          </button>
        </div>
      </div>
    </nav>
  );
}
