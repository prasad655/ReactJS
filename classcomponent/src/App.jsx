import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Classcomp1 from './classcomp/Classcomp1'
import Classcomp2 from './classcomp/Classcomp2'
import Classscomp3 from './classcomp/Classcomp3'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>Class comp session</h1>
    <Classcomp1 />
    <Classcomp2 />
    <Classscomp3/>
    </>
  )
}

export default App
