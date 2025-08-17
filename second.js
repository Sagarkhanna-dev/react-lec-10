// 1. code for understanding of useRef hook.
// 2. stores the previous value of money variable even after re - rendering by the other state variable.
// 3. useRef did not re-render because money is not a state variable. 
import React, {useState , useRef} from "react";
import ReactDOM from "react-dom/client";

function App(){
    const [count , setCount] = useState(0);
    const money = useRef(0);

    return(
        <>
        <div>
            <h1>Counter is : {count}</h1>
            <button onClick={()=>setCount(count+1)}> Increment </button>
        </div>
        <div>
            <h2>Money is : {money.current}</h2>
            <button onClick={()=>{
                money.current = money.current+1;
            }}>Increment</button>
        </div>
        </>
    )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);