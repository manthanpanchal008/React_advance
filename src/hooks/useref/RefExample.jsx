import React, { useRef, useState } from "react";

function RefExample() {
  const countRef = useRef(0);
  const [render, setRender] = useState(0);

  const handleClick = () => {
    countRef.current += 1;
    console.log("Ref Value:", countRef.current);
  };

  return (
    <div>
      <button onClick={handleClick}>Increase Ref</button>
      <button onClick={() => setRender(render + 1)}>
        Re-render Component
      </button>

      <p>Ref Value (no re-render): {countRef.current}</p>
    </div>
  );
}

export default RefExample;