
import React from "react";

const Checkbox = ({ text, checked, onChange }) => {
  return (
    <div className="checkbox-group">
      <input
        type="checkbox"
        id="terms"
        className="checkbox"
        checked={checked}
        onChange={onChange}
      />

      <label htmlFor="terms">
        {text}
      </label>
    </div>
  );
};

export default Checkbox;

