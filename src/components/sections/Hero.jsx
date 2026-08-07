function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-[#F8F5F2] flex items-center"
    >
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>

          <p className="text-[#6F4E37] uppercase tracking-[0.3em] font-semibold mb-4">
            Premium Ethiopian Coffee
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-[#3E2723]">
            Exporting Ethiopia's Finest Coffee
          </h1>

          <p className="mt-6 text-gray-600 text-lg leading-8 max-w-lg">
            We deliver high-quality Ethiopian coffee beans to international
            markets with exceptional taste, sustainable sourcing, and
            professional export services.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">

            <button className="bg-[#6F4E37] text-white px-8 py-4 rounded-full hover:bg-[#3E2723] transition">
              Explore Products
            </button>

            <button className="border border-[#6F4E37] text-[#6F4E37] px-8 py-4 rounded-full hover:bg-[#6F4E37] hover:text-white transition">
              Contact Us
            </button>

          </div>

        </div>

        {/* Right Content */}
        <div className="flex justify-center">

          <div className="w-[420px] h-[420px] rounded-full bg-[#E8DED5] flex items-center justify-center">

            <h2 className="text-2xl text-[#6F4E37]">
              Coffee Image
            </h2>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;