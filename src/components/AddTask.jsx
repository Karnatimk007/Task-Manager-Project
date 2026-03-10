import {useForm} from 'react-hook-form'
function AddTask({addNewTask}) {
    const {register,handleSubmit,reset}=useForm();

    const onSubmit=(data)=>{
        console.log(data)
        addNewTask(data)
        reset()
    }
  return (
   <div className="w-full sm:w-96 p-4">
  <h3 className="text-2xl sm:text-3xl md:text-4xl text-yellow-300 mb-4 text-center sm:text-left">
    Add Task
  </h3>
  <form onSubmit={handleSubmit(onSubmit)} className="flex  gap-3">
    <input
      type="text"
      className="border px-3 py-2 rounded w-full  "
      {...register("task", { required: true })}
      placeholder="Enter your task"
    />
    <button
      type="submit"
      className="w-full sm:w-28 bg-white rounded py-2 cursor-pointer ">
      Add Task
    </button>
  </form>
</div>
  )
}

export default AddTask