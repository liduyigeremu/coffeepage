import navigation from "../../data/navigation";
function Navbar() {
  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div>
          <h1 className="text-2xl font-bold text-[#3E2723]">
            Sircho Coffee
          </h1>
        </div>


        {/* Navigation Links */}
       <ul className="hidden md:flex items-center gap-8 text-gray-700">

  {navigation.map((item) => (
    <li key={item.id}>
      <a
        href={item.href}
        className="hover:text-[#6F4E37] transition"
      >
        {item.title}
      </a>
    </li>
  ))}

</ul>


        {/* Button */}
        <button 
          className="
          hidden md:block
          bg-[#6F4E37]
          text-white
          px-5
          py-2
          rounded-full
          hover:bg-[#3E2723]
          transition
          "
        >
          Contact Us
        </button>

      </div>
    </nav>
  );
}

export default Navbar;