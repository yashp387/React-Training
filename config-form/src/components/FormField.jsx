export default function FormField({ field, value, error, onChange, onBlur }) {
  const { name, label, type, options } = field;

  const handleChange = (e) => {
    if (type === "checkbox") {
      onChange(name, e.target.checked);
      return;
    }
    onChange(name, e.target.value);
  };

  return (
    <div>
      {type !== "checkbox" ? <label htmlFor={name}>{label}</label> : null}

      {type === "text" || type === "email" || type === "Number" ? (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={handleChange}
          onBlur={() => onBlur(name)}
          autoComplete="off"
          {...(name === "cardNumber" ? { maxLength: 16 } : {})}
        />
      ) : null}

      {type === "radio" ? (
        <div>
          {options.map((opt) => (
            <label key={opt.value}>
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={value === opt.value}
                onChange={handleChange}
                onBlur={() => onBlur(name)}
              />
              {opt.label}
            </label>
          ))}
        </div>
      ) : null}

      {type === "checkbox" ? (
        <label>
          <input
            id={name}
            name={name}
            type="checkbox"
            checked={!!value}
            onChange={handleChange}
            onBlur={() => onBlur(name)}
          />
          <span>{label}</span>
        </label>
      ) : null}

      {type === "select" ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={handleChange}
          onBlur={() => onBlur(name)}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : null}

      {type === "uppercase" ? (
        <input
          id={name}
          name={name}
          type="text"
          value={value}
          onChange={(e) => {
            const filtered = e.target.value
              .toUpperCase()
              .replace(/[^A-Z ]/g, "");
            onChange(name, filtered);
          }}
          onBlur={() => onBlur(name)}
          autoComplete="off"
          placeholder="A-Z only (spaces allowed)"
        />
      ) : null}

      {error ? (
        <div style={{ color: "red", fontSize: "12px" }}>{error}</div>
      ) : null}
    </div>
  );
}
