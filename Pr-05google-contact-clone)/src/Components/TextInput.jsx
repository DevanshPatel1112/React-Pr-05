const TextInput = ({ label, name, val, onChange, type = 'text' }) => (
  <div className="input-container">
    <input
      className="text-input"
      type={type}
      name={name}
      value={val}
      onChange={onChange}
      placeholder=" "
      autoComplete="off"
    />
    <label className="input-label">{label}</label>
  </div>
);

export default TextInput;
