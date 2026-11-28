function Input({
  type = "text",
  placeholder,
  value,
  onChange,
  name,
  autoComplete,
  required,
}) {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      autoComplete={autoComplete}
      required={required}
      className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition bg-white text-slate-900 placeholder:text-slate-400"
    />
  );
}

export default Input;