import { useState } from 'react'

function App() {
  const [color, setColor] = useState("orange")

  return (
    <div className="w-full h-screen" style={{ backgroundColor: color }}>
      <div className="fixed flex flex-wrap justify-center gap-3 bottom-12 inset-x-0 px-3 py-2">
        <button
          className="px-4 py-1 rounded-full text-white bg-green-700"
          onClick={() => setColor("green")}
        >
          Green
        </button>
        <button
          className="px-4 py-1 rounded-full text-white bg-red-700"
          onClick={() => setColor("red")}
        >
          Red
        </button>
        <button
          className="px-4 py-1 rounded-full text-white bg-blue-700"
          onClick={() => setColor("blue")}
        >
          Blue
        </button>
      </div>
    </div>
  )
}

export default App