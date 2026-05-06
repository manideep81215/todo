import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import './Task.css'

import { formatDateTime } from './utils/formatDateTime';
import { toast } from 'react-toastify';
import ConfirmModal from './ConfirmModal';
const Task = () => {
    const navigate = useNavigate();
    const {id} = useParams();
    const [task, setTask] = useState(null);
    const [showModal, setShowModal] = useState(false);
       const [showUpdateModal, setShowUpdateModal] = useState(false);
    useEffect(() => {
  axios.get(`http://localhost:8080/api/tasks/tasks/${id}`)
    .then(res => setTask(res.data))
    .catch(err => console.log(err));
}, [id]);
const confirmDelete = async () => {
  try {
    await axios.delete(`http://localhost:8080/api/tasks/${id}`);
    toast.success("deleted successfully");
    setShowModal(false);
    navigate("/tasks");
  } catch (err) {
    console.log(err);
    toast.error("error while deleting the task")
  }
};

const handleupdate = async() =>{
 
   try{ await axios.put(`http://localhost:8080/api/tasks/${id}`,task)
    toast.success("updated successfully!");
    setShowUpdateModal(false);
    navigate("/tasks")
}catch(err){
    console.log(err);
    toast.error("update failed")
}
}
if (!task) {
  return <p>Loading...</p>;
}
  return (

  
  <div className="task-page">
  
    <div className="task-card">
          <h1>Task ID: {id}</h1>
          <label>Title</label>
     <input
  type="text"
  value={task.title}
  onChange={(e) => setTask({ ...task, title: e.target.value })}
/>
 <label>Subject</label>
 <input
  type="text"
  value={task.subject}
  onChange={(e) => setTask({ ...task, subject: e.target.value })}
/>
 <label>Description</label>
<textarea
  value={task.desciption}
  onChange={(e) =>
    setTask({ ...task, desciption: e.target.value })
  }
  className="desc-box"
/>
 <label>Status</label>
<select
  value={task.status || "PENDING"}
  onChange={(e) =>
    setTask({ ...task, status: e.target.value })
  }
>
  <option value="PENDING">PENDING</option>
  <option value="COMPLETED">COMPLETED</option>
</select>
<br />

<p>Created At: {formatDateTime(task.Created_At)}</p>
<p>Last Modified At: {formatDateTime(task.Modified_At)}</p>
<div className="btn-group">
<button onClick={() => setShowModal(true)}>Delete</button>
  <button onClick={()=>setShowUpdateModal(true)}>Update</button>
</div>
 </div>
      {
        showModal && <ConfirmModal
        title = "Delete Task?"
        message = "This action Cannot be Undone!"
        onConfirm = {confirmDelete}
        onCancel = {()=>setShowModal(false)}
      />}
      {
        showUpdateModal && <ConfirmModal
        title = "Update The Task?"
        message = "This action Cannot be Undone!  and it will rewrite the content"
        onConfirm = {handleupdate}
        onCancel = {()=>setShowUpdateModal(false)} />
      }
  </div>
);
  
}

export default Task
