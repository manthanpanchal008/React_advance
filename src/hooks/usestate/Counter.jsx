import React,{useState} from 'react'

export const Counter = () => {
    const [count, setCount] = useState(0);

    return (
      <div>
        <h2>{count}</h2>
        <button className="w-40 py-3 active:scale-95 transition text-sm text-white rounded-full bg-slate-700" onClick={() => setCount(count + 1)}>Increment</button>
        <button className="w-40 py-3 active:scale-95 transition text-sm text-white rounded-full bg-slate-700" onClick={() => setCount(count - 1)}>Decrement</button>
      </div>
    );
}
