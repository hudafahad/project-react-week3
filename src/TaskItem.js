import React,{useState} from 'react'

 function TaskItem(props) {
       const [completed ,setcompleted]=useState(props.tasks.completed)
    
  return (
    <div className='task'>
        <div className='task-header'>
        <h1>{props.tasks.title}</h1>
        <div className='buttons'>
        <button onClick={() => setcompleted(!completed)}>
            Change
        </button>
        <button onClick={()=> 
         props.deletetask(props.tasks.id)
        }>
       Delet
        </button>
        </div>
        </div>
                <p>{completed? 'completed':'Not completed'}</p>

        </div>
  )
}
export default TaskItem;