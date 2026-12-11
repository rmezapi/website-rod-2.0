import { useState } from "react";
import { Link } from "@remix-run/react";
import { FaBars } from "react-icons/fa";

const pages = [
  { to: "/arts", label: "arts" },
  { to: "/computer-science", label: "computer science" },
  { to: "/contact", label: "contact" },
  { to: "/resume", label: "resume" },
];

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <nav className="w-full bg-black p-4 text-white">
      <div className="flex items-center">
        <Link to="/" onClick={close} className="pb-2 text-xl font-bold">
          rodrigo meza pineda
        </Link>
        <div className="ml-10 hidden md:flex md:items-center md:gap-8">
          {pages.map(({ to, label }) => (
            <Link key={to} to={to} prefetch="intent" className="block px-1 py-2">
              {label}
            </Link>
          ))}
        </div>
        <button
          type="button"
          className="ml-auto md:hidden"
          aria-label="Menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          <FaBars className="h-6 w-6" />
        </button>
      </div>
      <ul className={`md:hidden ${isOpen ? "block" : "hidden"}`}>
        {pages.map(({ to, label }) => (
          <li key={to}>
            <Link to={to} onClick={close} className="block py-2">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
