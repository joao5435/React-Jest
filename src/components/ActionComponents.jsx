import React from "react";

const ActionComponent = ({ label, labelColor }) => {
  const handleClick = () => {
    console.log("ACTION_CLICK");
  };

  return (
    <div>
      <p style={{ color: labelColor }} data-testid="label-text">
        {label}
      </p>

      <button onClick={handleClick}>
        Clique aqui
      </button>
    </div>
  );
};

export default ActionComponent;