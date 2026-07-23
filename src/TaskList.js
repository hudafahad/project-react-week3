import React from 'react'
import TaskItem from './TaskItem';
function TaskList(props) {
  return (
    <div>
        {props.tasks.map((t)=>(
        <TaskItem 
        kay={t.id}
        tasks={t}
        deletetask={props.deletetask}
        />
   ) )}
        
    </div>
  )
}
export default TaskList;