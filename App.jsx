import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './components/card'

function App() {
  const [count, setCount] = useState(0)
  let myObj ={
    username : "bithi",
    age : 21
  }

  return (
    <div className="flex flex-col items-center gap-6 p-6">

      {/* Header */}
      <h1 className="text-2xl font-bold text-red-400 text-center bg-blue-800 mx-auto w-fit rounded-xl flex items-center justify-center px-4 py-2">
        hello world
      </h1>

      {/* Card Component */}
      <Card  username = "code with mahbuba" btnText = "click me"/>
       <Card username= "Mahbuba Bithui" />

    </div>
  )
}

export default App