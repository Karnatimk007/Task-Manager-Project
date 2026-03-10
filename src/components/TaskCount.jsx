
function TaskCount({tasks}) {
    const completed = tasks.filter(t => t.completed).length
  return (
    <div>
        <h1 className="text-4xl text-yellow-300">Task Count</h1>
        <p className="text-2xl text-white">Total: {tasks.length}</p>
        <p className="text-2xl text-white">Completed: {completed}</p>
    </div>
  )
}

export default TaskCount
