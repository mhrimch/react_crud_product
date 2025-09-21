import { useState, useEffect } from 'react';

function CounterWithEffect() {
  const [count, setCount] = useState(0); // useState speichert den Zählerstand

  useEffect(() => {
    console.log(`Der Zähler ist jetzt: ${count}`); // useEffect reagiert auf Änderungen von count
  }, [count]); // Dieser Effekt läuft jedes Mal, wenn sich count ändert

  return (
    <div>
      <p>Zähler: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
    </div>
  );
}

function AnotherFunction(){
    return (<div><h1>test</h1></div>)
}
export default CounterWithEffect;
