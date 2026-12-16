import React from "react";

const InputField = ({
  label,
  type,
  placeholder,
  value,
  onChange,
  required
}) => {
  return (
    <div className="input-group">

      <label className="label">
        {label}
      </label>

      <input
        className="input1"
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
      />

    </div>
  );
};

export default InputField;