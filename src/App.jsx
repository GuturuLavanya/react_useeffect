import { useState } from "react"



function Counter(){
  const [count,setCount,]=useState(0)
  let increment=()=>{
    setCount((prev)=>prev+1)
    setCount((prev)=>prev+1)
    // setCount(count+1)
  }
  let decrement=()=>{
    setCount((prev)=>prev-1)
    setCount((prev)=>prev-1)
    // setCount(count-1)
  }
  return(
    <div>
      <h2>count:{count}</h2>
    <button onClick={increment}>Increment</button>
    <button onClick={decrement}>Decrement</button>
    </div>
  )
}
export default Counter