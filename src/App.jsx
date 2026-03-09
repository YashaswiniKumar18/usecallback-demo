import { useState, useCallback } from "react";
import ChildButton from "./ChildButton";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [otherCount, setOtherCount] = useState(0);

  const increaseCount = () => {
    setCount(count + 1);
  };

  const increaseOther = () => {
    setOtherCount(otherCount + 1);
  };

  // useCallback example
  const resetCount = useCallback(() => {
    setCount(0);
  }, []);

  return (
    <div className="container">
      <h1>useCallback Demo</h1>

      <div className="card">
        <h2>Main Counter: {count}</h2>
        <button onClick={increaseCount}>Increase Counter</button>
      </div>

      <div className="card">
        <h2>Other Counter: {otherCount}</h2>
        <button onClick={increaseOther}>Increase Other</button>
      </div>

      <ChildButton reset={resetCount} />
    </div>
  );
}

export default App;
