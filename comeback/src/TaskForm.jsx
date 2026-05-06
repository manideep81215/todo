import React from "react";

const TaskForm = ({ task, setTask }) => {
  return (
    <>
    <label>Title</label>
      <input
        type="text"
        placeholder="enter the title"
        value={task.title}
        onChange={(e) =>
          setTask({ ...task, title: e.target.value })
        }
      />
      <label>Subject</label>
      <input
        type="text"
        placeholder="enter the subject"
        value={task.subject}
        onChange={(e) =>
          setTask({ ...task, subject: e.target.value })
        }
      />
        <label>Description</label>
      <textarea
        value={task.desciption}
        placeholder="description"
        onChange={(e) =>
          setTask({ ...task, desciption: e.target.value })
        }
      />
        <label>Status</label>
      <select
        value={task.status}
        onChange={(e) =>
          setTask({ ...task, status: e.target.value })
        }
      >
        <option value="PENDING">PENDING</option>
        <option value="COMPLETED">COMPLETED</option>
      </select>
    </>
  );
};

export default TaskForm;