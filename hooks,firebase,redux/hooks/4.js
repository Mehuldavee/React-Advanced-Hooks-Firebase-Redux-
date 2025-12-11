// Create react app to avoid re-renders in react application by us

import React, { useState, useRef } from 'react';

function RefExample() {
  const [count, setCount] = useState(0);
  const renders = useRef(0);

  renders.current += 1;

  return (
    <div>
      <p>Render count: {renders.current}</p>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default RefExample;