import React, { useEffect } from 'react'
import logo from './Assets/t2.png'
import { useState } from 'react'
import { FaTasks } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";
import { BsCircle } from "react-icons/bs";
import { FaTrash } from "react-icons/fa"; 
import { MdDarkMode } from "react-icons/md";
import { MdLightMode } from "react-icons/md";
export default function Product() {
  const [email,setEmail]=useState("")
   const [error,setError]=useState("")
  const [password,setPassword]=useState("")
const [clicked,setClicked]=useState(false)
  const [isSigned,setIsSigned]=useState(false)
  const [deleted,setDeleted]=useState(false)
  const [add,setIsAdd]=useState(false)
 const [dark,setDark]=useState(false)
  const [task,setTask]=useState('')
  const [hidden,setHidden]=useState(false)
  
 const [lists,setLists] = useState(()=>{
  const saved = localStorage.getItem("tasks")
  return saved ? JSON.parse(saved) : []
})
useEffect(()=>{
  localStorage.setItem("tasks", JSON.stringify(lists))
},[lists])
  const handleSubmit=(e)=>{
    e.preventDefault();
   if(email==="yabget19@gmail.com" && password==="1234"){
    setIsSigned(true);
    setEmail('');
    setError('');
    setPassword('');
    
   }
   else{
    setError("Email or Password is incorrect")
   }
  }
  const handleClick=(e)=>{
     e.preventDefault();
    console.log("hello");

  }
  const handleDelete=(index)=>{
const newList=lists.filter((_,i)=>i!==index)
setLists(newList)
  }
  const handleAdd=()=>{
   setIsAdd(true)
  }
  const handleTaskAdd = ()=>{
  console.log("Adding task:", task)

  if(task.trim() === "") return

  setLists([...lists, {text:task, done:false}])
  setTask("")
  setIsAdd(false)
}
const handleDark=()=>{
  setDark(!dark);
  
}
const handleHidden=()=>{
  setHidden(!hidden)
}
  return (
<div className='container' >
      <div className={isSigned?"logoo":"logo"}  style={{
      backgroundColor: dark ? "rgb(51, 49, 68)" : "whitesmoke"
      
    }}>
        <img src={logo}/>
{isSigned?(<div className='lists' style={{color:dark?"white":"black",padding:"30px 0px"}}>
  <p> <FaTasks size={23} /> Tasks</p>

  <div onClick={handleDark }>{dark?<p><MdLightMode size={25} />Light Mode</p>:<p><MdDarkMode size={25} />Dark Mode</p> 

}</div>

</div>):""}
      </div>
    
    {isSigned?(
  <div className="tasks" style={{background:dark?"rgb(4, 2, 32)":"white"}}>
   
  
    <h1 style={{color:dark?"white":"black"}}>All your Tasks</h1>
  {lists.map((item,index)=>(
<p key={index} className='task'>
  <BsCircle
    size={14}
    style={{
      paddingRight:'10px',
      borderRight:"2px solid gray",
      marginRight:"10px"
    }}
  />

  {item.text}

  <FaTrash
    onClick={()=>handleDelete(index)}
    size={18}
    style={{
      color:"red",
      cursor:"pointer",
  
    }}
  />
</p>
))}
      <button className='add' onClick={handleAdd}>Add a task</button>
      <div className={add?'overlayAfter':"overlayBefore"} style={{backgroundColor:dark?"rgb(154, 152, 182)":"white"}}>
        <h1>Add your Tasks todo</h1>
        <label style={{color:dark?"black":"black"}}>Insert task</label>
       
        <input value={task} onChange={(e)=>{
        setTask(e.target.value)
        }}/>
         <div className='buttons'>
          <button className='cancel' onClick={()=>setIsAdd(false)}>Cancel</button>
          <button className='addBtn' onClick={handleTaskAdd}>Add</button>
        </div>
      </div>
  </div>
  
):
      <div className='box'>
      <div className='login'>
        <h1>Welcome to tasker</h1>
       
        <form onSubmit={handleSubmit}>
          <label>Please insert your information to access your tasks.</label>
          <label>Email</label>

          <input placeholder='insert your email'type='email' value={email} onChange={(e)=>setEmail(e.target.value)}/>
            <label>Password</label>
           
          <input placeholder='insert your password' type='password' value={password} onChange={(e)=>setPassword(e.target.value)}/>
         
          <button type="submit" className='btns'>Submit</button>
            {error && <p className='error'>{error}</p>}
          <label>Do you have an Account?<span>Sign up</span></label>
        </form>
      </div>
    </div>
}
    </div>
  )
}
