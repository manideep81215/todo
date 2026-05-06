import React from 'react'
import { Routes, Route } from 'react-router-dom';
import Home from './Home'
import ViewTasks from './ViewTasks';
import CreateTask from './CreateTask';
import Task from './Task';
import ConfirmModal from "./ConfirmModal";
import Navbar from './Navbar';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/tasks' element={<ViewTasks />} />
        <Route path='/create' element={<CreateTask />} />
        <Route path='/task/:id' element={<Task />} />
      </Routes>
      <ToastContainer />
    </>
  )
}

export default App;