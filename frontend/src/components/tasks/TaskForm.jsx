import { useState } from "react";

const emptyForm = {
  title: "",
  description: "",
  status: "pending",
  priority: "medium",
  dueDate: "",
};

const getFormData = (initialData) => ({
  title: initialData?.title || "",
  description: initialData?.description || "",
  status: initialData?.status || "pending",
  priority: initialData?.priority || "medium",
  dueDate: initialData?.dueDate ? initialData.dueDate.slice(0, 10) : "",
});

const TaskForm = ({ initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState(() =>
    initialData ? getFormData(initialData) : emptyForm,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");

    if (!formData.title.trim()) {
      setError("Task title is required");
      return;
    }

    setLoading(true);

    try {
      await onSubmit({
        ...formData,
        title: formData.title.trim(),
        description: formData.description.trim(),
      });
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h3 id="task-dialog-title">
        {initialData ? "Edit Task" : "Create New Task"}
      </h3>

      <label htmlFor="title">Task Title</label>
      <input
        id="title"
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Enter task title"
        required
      />

      <label htmlFor="description">Description</label>
      <textarea
        id="description"
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Enter task description"
        rows={3}
      />

      <div className="form-row">
        <div>
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div>
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <label htmlFor="dueDate">Due Date</label>
      <input
        id="dueDate"
        type="date"
        name="dueDate"
        value={formData.dueDate}
        onChange={handleChange}
        required
      />

      {error && <p className="error-message">{error}</p>}

      <div className="form-actions">
        <button type="button" onClick={onCancel} disabled={loading}>
          Cancel
        </button>

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : initialData ? "Update Task" : "Create Task"}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
