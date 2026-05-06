import React, { useEffect, useState } from 'react';
import axios from "axios";
import './ViewTask.css';
import { Link, useNavigate } from 'react-router-dom';
import { formatDateTime } from './utils/formatDateTime';

const ViewTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:8080/api/tasks/alltasks")
      .then(res => {
        console.log("API DATA:", res.data);

        // ensure array
        if (Array.isArray(res.data)) {
          setTasks(res.data);
        } else {
          setTasks([]);
        }
      })
      .catch(err => {
        console.log(err);
        setTasks([]);
      })
      .finally(() => setLoading(false));
  }, []);

const filteredTasks = tasks.filter((task) => {
  const query = search.toLowerCase();

  const matchesSearch =
    task.title?.toLowerCase().includes(query) ||
    task.subject?.toLowerCase().includes(query) ||
    task.desciption?.toLowerCase().includes(query);

  const matchesStatus =
    !statusFilter || task.status === statusFilter;

  return matchesSearch && matchesStatus;
});
  const truncateText = (text, maxLength) => {
    if (!text) return "";
    return text.length > maxLength
      ? text.substring(0, maxLength) + "..."
      : text;
  };

  if (loading) {
    return <h2 className="no-tasks">Loading tasks...</h2>;
  }

  return (
    <>
      <h1 className="heading">ALL TASKS</h1>

     <div className="search-wrapper">
  <input
    className="bar"
    type="text"
    value={search}
    placeholder="Enter the title to search"
    onChange={(e) => setSearch(e.target.value)}
  />

  <select
    className="status-dropdown"
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
  >
    <option value="">All</option>
    <option value="PENDING">Pending</option>
    <option value="COMPLETED">Completed</option>
  </select>
</div>
      <div className="task-container">
        {tasks.length === 0 ? (
          <div className='no-tasks'>
            <h2>No Tasks there yet</h2>
            <Link to={"/create"}>
              <button>Create a task</button>
            </Link>
          </div>
        ) : filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <div
              className="task"
              key={task.id}
              onClick={() => navigate(`/task/${task.id}`)}
            >
              <h2>{task.title}</h2>
              <h4>{task.subject}</h4>
              <p title={task.desciption}>
                {truncateText(task.desciption, 50)}
              </p>
              <span className="status" style={{backgroundColor:task.status === 'PENDING' ? 'red' : 'green'}}>{task.status}</span>
               <p>{formatDateTime(task.Created_At)}</p>
            </div>
          ))
        ) : (
          <p className='not-found'>No matching tasks found</p>
        )}
      </div>
    </>
  );
};

export default ViewTasks;