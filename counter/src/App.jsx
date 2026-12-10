import { useState } from 'react'
function App(){
 const [counter,setCounter] = useState(15);
 const addValue = () =>{
  if(counter===20)
  {
    return;
  }
  setCounter(counter+1);
 }
 const reset = ()=>{
  setCounter(15);
 }
 const removeValue = ()=>{
  if(counter===0)
  {
    return;
  }
  setCounter(counter-1);
 }
 return(
  <>
  <h1>Counter:{counter}</h1>
  <button onClick={addValue} disabled={counter===20}>Add</button>
  {counter===20 &&<p>Maximum limit.</p>}
  <button onClick={removeValue} disabled={counter===0}>Remove</button>
  <button onClick={reset}>Reset</button>
  </>
 )

}
export default App
