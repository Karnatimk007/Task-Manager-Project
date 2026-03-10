import AddTask from './AddTask'
import TaskList from './TaskList'
import TaskCount from './TaskCount'
import { useState } from 'react'
function TaskManager() {
    let [tasks,setTasks]=useState([])
    const addNewTask=(task)=>{
        setTasks([...tasks,{...task, completed: false}]) 
    }
    const toggleComplete=(index)=>{
        setTasks(tasks.map((t,i)=> i===index ? {...t, completed: !t.completed} : t))
    }
    const deleteAll=()=>{
        setTasks([])
    }
  return (
   <div className="mx-4 md:mx-10 lg:mx-20 p-4 md:p-8 lg:p-10 min-h-screen">
  <h1 className="text-3xl md:text-5xl lg:text-7xl text-blue-200 text-center">
    Task Manager
  </h1>
  <div className="flex flex-col lg:flex-row gap-6 justify-around items-center 
                  bg-pink-400 rounded-2xl mt-10 p-6">
    <AddTask addNewTask={addNewTask} />

    <TaskList tasks={tasks} toggleComplete={toggleComplete} />

    <TaskCount tasks={tasks} />

  </div>

  <div className="flex justify-center">
    <button 
      className="w-50 md:w-30 bg-white rounded mt-10 p-2 cursor-pointer"
      onClick={deleteAll}
    >
      Delete All
    </button>
  </div>

</div>
  )
}

export default TaskManager