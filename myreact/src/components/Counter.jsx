import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  function handleIncrement() {
    setCount(count + 1);
    console.log(count);
  }

  function handleDecrement() {
     if(count==0){
        alert("Can't decrease now");
            return;
    }
    setCount(count - 1);
    console.log(count);
  }

  return (
    <div>
      <h1>Counter App</h1>
      <h3>Count = {count}</h3>

      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
    </div>
  );
}
