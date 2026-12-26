function FilterButtons({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="mb-4 flex flex-wrap gap-3">
      {options.map(([id, text]) => (
        <button
          key={id}
          type="button"
          aria-pressed={value === id}
          onClick={() => onChange(id)}
          className={`rounded-lg border border-cyan-500 px-5 py-2 ${
            value === id ? "bg-cyan-500 text-slate-950 font-semibold" : "text-cyan-400"
          }`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

export default FilterButtons;
