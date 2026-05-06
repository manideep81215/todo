import React from 'react'
import './Home.css'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <>
 <h1 className='h1-header'>TODO APPLICATION</h1>
<div className='btn-container '>
    <Link to={"/tasks"}> 
 <button className='view-all'>View all tasks</button>
        </ Link > 
<Link to={"/create"}>
 <button className='create'>Create new task</button>
 </Link>
 </div>
    </>
  )
}

export default Home