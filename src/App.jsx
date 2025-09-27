import React from 'react'
import animals from './database.json'
import Animal from './Animal'

function App() {
  return (
    <div className="min-h-screen bg-gray-200 p-8">
      
      <h1 className="text-4xl font-bold text-center text-[#8FA31E]  mb-16 m-4"><span className='line-through  text-amber-300'>satın alma</span>  SAHİPLEN</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
        {animals.map((animal) => (
          <Animal key={animal.id} animal={animal} />
        ))}
      </div>
    </div>
  )
}

export default App
