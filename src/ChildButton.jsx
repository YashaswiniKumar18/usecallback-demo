import React from "react";

const ChildButton = React.memo(({ reset }) => {
  console.log("Child component rendered");

  return (
    <div>
      <button onClick={reset}>Reset Main Counter</button>
    </div>
  );
});

export default ChildButton;