import React, { useState } from 'react'
import Card from './Card'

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

const Notes = () => {

    const [title,setTitle] = useState('') ;
    const [detail,setDetail] = useState('') ;
    const [task,setTask] = useState([]) ;
    const randomColor = colors[Math.floor(Math.random() * colors.length)]

    const submitHandler = (e)=>{
        e.preventDefault() ;

        const copyTaks = [...task] 
        copyTaks.push({title,detail})
        setTask(copyTaks) ;

        console.log(task)
    }

    const deleteHandler = (index)=>{
      const copytask = [...task] 
      copytask.splice(indexedDB,1) 
      setTask (copytask)
    }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-pink-50 to-blue-50 p-6">
      
      <div className="flex flex-col items-center mb-8">
        <img
          src="https://img.freepik.com/premium-vector/notes-icon-logo-vector-design-template_827767-4987.jpg"
          alt="Notes Logo"
          className="w-20 h-20 rounded-full mb-3 shadow-md"
        />
        <h1 className="text-3xl font-bold text-gray-800">My Notes App</h1>
      </div>

      
      <div className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow-md mb-10">
        <form className="flex flex-col space-y-4" onSubmit={(e)=>submitHandler(e)}>
          <input
            value={title}
            type="text"
            placeholder="Enter Task Title"
            className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            onChange={(e)=>setTitle(e.target.value)}
          />
          <textarea
            value={detail}
            placeholder="Enter Task Details"
            className="border border-gray-300 rounded-lg p-2 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400"
            onChange={(e)=>setDetail(e.target.value)}
          ></textarea>
          <button
            type="submit"
            className="bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Add Task
          </button>
        </form>
      </div>

      
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Your Notes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ">
          {task.map(function(elem , idx){
            return (
              <div key={idx} className={`${randomColor} shadow-md rounded-xl p-4 w-full max-w-sm mx-auto border hover:shadow-lg transition`}>
                
                <div className="flex justify-between items-center mb-2">
                  <h2 className="text-lg font-semibold text-gray-800">{elem.title} </h2>
                  <h3 className="text-sm text-gray-600">Time Created</h3>
                </div>

                
                <p className="text-gray-700 mb-4">
                {elem.detail}
                </p>

                <button onClick={()=>deleteHandler(idx)} className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition">
                  Delete
                </button>

              </div>
            )
            
          })}
        </div>
      </div>
    </div>
  )
}

export default Notes