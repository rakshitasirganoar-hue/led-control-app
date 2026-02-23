import { useState } from 'react';

export default function App() {
  const [isOn, setIsOn] = useState(false);

  return (
    <div>
      <h1>LED Control App</h1>

      <button onClick={() => setIsOn(true)}>
        LED ON
      </button>

      <button onClick={() => setIsOn(false)}>
        LED OFF
      </button>

      <h2>{isOn ? "LED is ON 💡" : "LED is OFF ❌"}</h2>
    </div>
  );
} 
