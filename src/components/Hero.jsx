function Hero({ children }) {
  return (
    <header className="relative flex min-h-[32rem] md:min-h-[85svh] flex-col justify-end">
      <img
        src="/angkor-wat.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[center_25%]"
      />
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-slate-950/40 to-slate-950" />

      <div className="relative px-4 pt-20 pb-6 text-center">
        <h1 className="animate-rise text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-balance">
          Places to visit in Siem Reap
        </h1>
        <p className="animate-rise mt-2 sm:mt-4 text-slate-300 [animation-delay:150ms]">
          Temples, cafes and food for our trip
        </p>

        <div className="mt-6 space-y-2">{children}</div>
      </div>
    </header>
  );
}

export default Hero;