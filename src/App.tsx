import { useState } from 'react'
import JoyrideDemo from './react-joyride-demo'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <JoyrideDemo />
    </>
  )
}

export default App
