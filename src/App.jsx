import { useState } from "react";
import "./App.css";
import Button from "./components/Button";

function App() {
 const [count, setCount] = useState(0);
 const [name, setName] = useState("");
 
 return (
 <>
  <Button title="Click me" onClick={() => setCount(count + 1)} />
   <p>Count: {count}</p>
   
   <div>
     <input
     type="text"
     value={name}
     placeholder="Enter your name"
     onChange={(e) => 
setName(e.target.value)}
     /> 
     <p>Nama : {name}</p> 
     </div> 
    </>
  );
}
    
export default App;