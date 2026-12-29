const TaskItem = ({ task, onEdit, onDelete }) => {
  return (
    <tr>
      <td>
        <strong>{task.title}</strong>
        <p className="task-description">
          {task.description || "No description"}
        </p>
      </td>

      <td>
        <span className={`status ${task.status}`}>
          {task.status}
        </span>
      </td>

      <td>
        <span className={`priority ${task.priority}`}>
          {task.priority}
        </span>
      </td>

      <td>
        {task.dueDate
          ? new Date(task.dueDate).toLocaleDateString()
          : "No date"}
      </td>

      <td>
        <div className="task-actions">
          <button onClick={() => onEdit(task)}>
            Edit
          </button>

          <button
            className="delete-button"
            onClick={() => onDelete(task._id)}
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
};

export default TaskItem;