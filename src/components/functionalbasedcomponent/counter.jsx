import { useEffect } from "react"
import { useState } from "react"






function Counterapp(){
    const [count,setcount]=useState(0)

    useEffect(()=>{
        let timerId=setInterval(()=>{
            console.log("timer running...")
         setcount((prev)=>prev+1)
        },1000)
        return()=>{clearInterval(timerId)}
    },[])
    const increment=()=>{
        setcount((prev)=>prev+1)
    }
    const decrement=()=>{
        setcount((prev)=>prev-1)
    }
    return(
        <>
        <h2>count:{count}</h2>
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>

        </>
    )
}
export default Counterapp

export function Toggle(){
     const [display,setdisplay]=useState(true)
    const handleClick=()=>{
        setdisplay((prev=>!prev))
    }
    return(
        <div>
            {display?<Counterapp/>:"counter app disappear"}
        <button onClick={handleClick}>{display?"hide":"show"}</button>
        </div>
    )
}
