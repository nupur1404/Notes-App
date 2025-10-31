import React from 'react'

const colors = [
  'bg-red-100',
  'bg-yellow-100',
  'bg-green-100',
  'bg-blue-100',
  'bg-purple-100',
  'bg-pink-100',
  'bg-orange-100',
  'bg-teal-100'
]

const Card = (props) => {
  
  const randomColor = colors[Math.floor(Math.random() * colors.length)]

  return (
    <div className={`${randomColor} shadow-md rounded-xl p-4 w-full max-w-sm mx-auto border hover:shadow-lg transition`}>
      
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-lg font-semibold text-gray-800">{props.title} </h2>
        <h3 className="text-sm text-gray-600">Time Created</h3>
      </div>

      
      <p className="text-gray-700 mb-4">
       {props.detail}
      </p>

      <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition">
        Delete
      </button>
    </div>
  )
}

export default Card