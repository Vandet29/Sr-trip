function Hero() {
  return (
    <header
      className="bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(2,6,23,0.65), rgba(2,6,23,0.55) 60%, #020617), url('/angkor-wat.webp')",
      }}
    >
      <h1 className="max-w-5xl mx-auto px-4 py-24 sm:py-36 text-5xl sm:text-6xl font-black">
        Places to visit in Siem Reap
      </h1>
    </header>
  );
}

export default Hero;
