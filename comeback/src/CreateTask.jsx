import axios from 'axios';
import React, { useState } from 'react'
import './CreateTask.css'

import { useNavigate } from 'react-router-dom';
import TaskForm from './TaskForm';
import { toast } from 'react-toastify';
    const CreateTask = () => {
      
         const [task, setTask] = useState({
    title: "",
     subject: "",
    desciption: "",
    status: "PENDING"
  });
  const isDisabled = !task.title.trim() || !task.subject.trim();
  
         const navigate = useNavigate();
       const handleCreate = async (e) => {
  e.preventDefault();
         if (!task.title.trim() || !task.subject.trim()) {
    toast.error("Title and Subject are required");
    return;}
     console.log(formData);
  try {
    
    await axios.post(

      "http://localhost:8080/api/tasks/tasks",
      task
    );
   
    toast.success("Task added successfully");

    navigate("/tasks");

    setTask({
      title: "",
      desciption: "",
      status: "PENDING"
    });

  } catch (err) {
    toast.error("failed to create a task")
    console.log(err);
  }
};
    return (
      <>
     <form onSubmit={handleCreate} className="form-container">

  <TaskForm task={task} setTask={setTask} />

  <button className='submit-btn' type="submit" disabled={isDisabled}>Add Task</button>

</form>
      </>
                   
    )
    }
export default CreateTask