import { useState } from "react"

export default function Batsman () {
    let [runs, setRuns] = useState(0);

const handleSingle =()=>{
    const updatedRuns = runs+1;
    setRuns(updatedRuns);
}

const handleSix =()=>{
    const updatedRuns = runs+6;
    setRuns(updatedRuns);
}

    return (
        <div>
            <h3>bangla bats man</h3>
            <h1>Score: {runs}</h1>
        <button onClick={handleSingle}>Single</button>
        <button>double</button>
        <button>four</button>
        <button onClick={handleSix}>six</button>
        </div>
    )
}