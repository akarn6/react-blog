import { useState } from 'react';
import Header from "./Header";
import User from "./User";

function App() {
  const [counter, setCounter] = useState(0)
  return (
    <>
      <div>
        <h1> Counter Val : {counter} </h1>
        <User></User>
        <button onClick= {()=> setCounter(counter+1)}>Increase Counter Val</button>
      </div>
    </>
  );
}

export default App;
