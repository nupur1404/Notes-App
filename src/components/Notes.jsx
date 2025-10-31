import React, { useState } from 'react'
import Card from './Card'

const Notes = () => {

    const [title,setTitle] = useState('') ;
    const [detail,setDetail] = useState('') ;
    const [task,setTask] = useState([]) ;

    const submitHandler = (e)=>{
        e.preventDefault() ;

        const copyTaks = [...task] 
        copyTaks.push({title,detail})
        setTask(copyTaks) ;

        console.log(task)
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
            return <Card key = {idx} title ={elem.title} detail = {elem.detail} />
          })}
        </div>
      </div>
    </div>
  )
}

export default Notes