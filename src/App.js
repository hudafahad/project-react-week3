import React , {useState} from 'react'
import TaskList from './TaskList';
import './App.css';
 function App() {
   const [tasks,settasks]=useState([
    {id:1 , title :"Study React", completed :false},
    {id:2 , title : "Complete JavaScript Task" , completed : true},
    {id:3 , title : "Read React Documentation" , completed : false },
    {id:4 , title : "Push Project to GitHub" , completed : true },
    {id:5 , title : "Practice Components" , completed : true},
    {id:6 , title : "Review usestate" , completed : false},
    {id:7 , title : "Fix CSS" , completed : true},
    {id:8 , title : "Test Application" , completed : false},
   ]);
   const [newtask,setnewtask]=useState('')
   const [error,seterror]=useState('')
   
   const addtask =()=>{
    if (newtask.trim() === ''){
       seterror('task cannot be empty')  
       return;      
      }
      seterror('');
    const task ={
      title : newtask,
      id : tasks.length +1,
      completed : false
    };
    settasks([
      ...tasks,
      task
    ]);
    setnewtask('');
    };

    const deletetask =(id)=>{
      settasks (tasks.filter(item=>
        item.id !==id
      ));
    };
    
   return (
    <div>
     <h1>Simple Task Tracker</h1>
      {tasks.length===0?(<p>No tasks available</p>)
      :(
    <TaskList tasks={tasks} 
    deletetask={deletetask}
     />)}
    <input 
    value={newtask}
    onChange={(e)=>
    {
    setnewtask (e.target.value);
    }}
    />
    <p>{error}</p>
    <button onClick={addtask}>
      add
    </button>
    </div>
   )
 }

export default App;