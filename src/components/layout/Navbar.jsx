import { useState } from "react";
import { GiCoffeeBeans } from "react-icons/gi";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import navigation from "../../data/navigation";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer flex-shrink-0">
          <GiCoffeeBeans className="text-3xl text-[#6F4E37]" />

          <div>
            <h1 className="text-2xl font-bold text-[#3E2723]">
              Sircho Coffee
            </h1>

            <p className="text-xs tracking-widest text-gray-500 uppercase">
              Coffee Export
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex flex-1 justify-center items-center gap-8 text-gray-700">

          {navigation.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                className="
                  relative
                  font-medium
                  transition-all
                  duration-300
                  hover:text-[#6F4E37]
                "
              >
                {item.title}
              </a>
            </li>
          ))}

        </ul>

        {/* Desktop Button */}
        <div className="hidden md:block flex-shrink-0">
          <button
            className="
              bg-[#6F4E37]
              text-white
              font-medium
              px-6
              py-3
              rounded-full
              whitespace-nowrap
              hover:bg-[#3E2723]
              transition-all
              duration-300
              hover:scale-105
              shadow-md
              hover:shadow-lg
            "
          >
            Contact Us
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl text-[#3E2723]"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiOutlineX /> : <HiOutlineMenu />}
        </button>

      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <ul className="flex flex-col items-center gap-6 py-6">

            {navigation.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="text-gray-700 hover:text-[#6F4E37] transition"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.title}
                </a>
              </li>
            ))}

            <button
              className="
                bg-[#6F4E37]
                text-white
                px-6
                py-3
                rounded-full
                hover:bg-[#3E2723]
                transition-all
                duration-300
              "
            >
              Contact Us
            </button>

          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;