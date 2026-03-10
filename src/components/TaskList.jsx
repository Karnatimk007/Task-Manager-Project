import React from 'react'

function TaskList({tasks, toggleComplete}) {
  return (
    <div className='mb-5'>
        <h1 className='text-4xl text-yellow-300 mb-3'>List of Tasks</h1>
        {
        tasks.length===0 ? <p>No tasks added yet</p> :  tasks.map((task,index)=>{
                return(
                    <div key={index} className='flex items-center gap-3 mb-2'>
                        <input
                          type="checkbox"
                          checked={task.completed}
                          onChange={()=>toggleComplete(index)}
                          className='w-5 h-5 cursor-pointer'
                        />
                        <p className={'text-2xl text-white'}>
                          {task.task}
                        </p>
                    </div>
                )
            })
        }
    </div>
  )
}

export default TaskList