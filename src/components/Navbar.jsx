import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);

  const handleNavigate = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setOpen(false); // important for mobile menu
  };

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Story", path: "/story" },
    { label: "Characters", path: "/characters" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b-2 border-red-600">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-3xl font-black uppercase italic tracking-wide text-red-500 rotate-[-2deg]">
          Persona 5
        </h1>

        {/* Desktop Nav */}
        <ul className="hidden md:flex gap-8 font-bold uppercase text-sm">
          {navItems.map((item) => (
            <li
              key={item.label}
              onClick={() => handleNavigate(item.path)}
              className="text-white cursor-pointer relative hover:text-red-500 transition"
            >
              {item.label}
            </li>
          ))}
        </ul>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden cursor-pointer flex flex-col gap-1"
        >
          <span
            className={`h-0.5 w-6 bg-red-500 transition ${
              open ? "rotate-45 translate-y-1.5" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-red-500 transition ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-red-500 transition ${
              open ? "-rotate-45 -translate-y-1.5" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-black border-t border-red-600 ${
          open ? "max-h-60 py-4" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col items-center gap-4 font-bold uppercase text-sm">
          {navItems.map((item) => (
            <li
              key={item.label}
              className="text-white cursor-pointer hover:text-red-500 transition"
              onClick={() => handleNavigate(item.path)}
            >
              {item.label}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
