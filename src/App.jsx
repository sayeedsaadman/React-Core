import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Counter from './counter'
import Batsman from './batsman'

function App() {
  const [count, setCount] = useState(0)

  
  function handleClick(){
    alert('I am clicked');
  }

  const handleClick2 = () => {
    alert('click 2');
  }
  return (
    <>
      <Batsman></Batsman>
      <h3>Vite + React</h3>
      {/* <button onClick="handleClick()">Click Me</button> */}
    <button onClick={handleClick}>Click Me</button>
    <button onClick={handleClick2}>Click Me 2</button>
    
    <Counter></Counter>
    </>
  )
}

export default App
