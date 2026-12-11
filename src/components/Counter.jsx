import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="container mt-5 text-center">
      <div className="card p-4 shadow-sm mx-auto" style={{ maxWidth: "350px" }}>
        <h3 className="display-4 mb-3">{count}</h3>
        <div className="d-flex justify-content-center gap-2">
          <button
            className="btn btn-danger"
            onClick={() => setCount(count - 1)}
            disabled={count === 0}
          >
            Decrease
          </button>
          <button className="btn btn-secondary" onClick={() => setCount(0)}>
            Reset
          </button>
          <button
            className="btn btn-success"
            onClick={() => setCount(count + 1)}
          >
            Increase
          </button>
        </div>
      </div>
    </div>
  );
};

export default Counter;
