import { useState } from "react";

export default function Counter(){
    const [count, setCounter] = useState(0);

    return(
        <>
            <span data-testid="count">{count}</span>
            <button  onClick={()=> setCounter(prev=>prev+1)}>Increment</button>
        </>
    );
}