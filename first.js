
// 1. code for understanding of useMemo hook.
// 2. re-render hone pe jo previous data tha , can store that in the form of catch for the future use.
// 3. we can do same thing with useEffect hook but,
// 4. ek baar re-render hone se bachata hai jisse time bhi save hota hai agar hmm useEffect hook ko use karte 
// 5. ek state variable banane se bach sakte hai agar hmm useEffect hook ko use karte , kyoki result jo bhi aaye usse DOM pe to manipulate too karna hii padega and for the we what a special fn which comes for useState after a creation of state variable.

import React, {useState , useMemo, useCallback} from "react";
import ReactDOM from "react-dom/client";

function Apk(){
    const [count , setCount] = useState(0);
    const [num , setNum] = useState("");

    const fibonacci = useCallback((n)=>{
        if(n<=1)
            return n;
        return fibonacci(n-1) + fibonacci(n-2);
    },[])

    // const 
    let result = useMemo(()=>fibonacci(num),[num]);
    return(
        <>
        <div>
            <h1>Counter is : {count}</h1>
            <button onClick={()=>setCount(count+1)}> Increment </button>
        </div>
        <div>
            <h2>Fibonacci number is : {result}</h2>
            <input type="number" value={num} onChange={(e) => setNum(e.target.value)}></input>
        </div>
        </>
    )
}

ReactDOM.createRoot(document.getElementById('root')).render(<Apk/>);