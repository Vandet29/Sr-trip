function FilterButtons({ label, options, value, onChange }) {
  const index = options.findIndex(([id]) => id === value);

  return (
    <div
      role="group"
      aria-label={label}
      className="relative mx-auto grid max-w-md auto-cols-fr grid-flow-col rounded-full bg-slate-900 p-1"
    >
      {/* Highlight that slides to the selected button */}
      <span
        aria-hidden="true"
        className="absolute inset-y-1 left-1 rounded-full bg-cyan-400 transition-transform duration-300 ease-out"
        style={{
          width: `calc((100% - 0.5rem) / ${options.length})`,
          transform: `translateX(${index * 100}%)`,
        }}
      />
      {options.map(([id, text]) => (
        <button
          key={id}
          type="button"
          aria-pressed={value === id}
          onClick={() => onChange(id)}
          className={`relative rounded-full px-2 py-2 text-sm font-medium transition-colors duration-300 ${
            value === id ? "text-slate-950" : "text-slate-300"
          }`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

export default FilterButtons;