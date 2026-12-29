const TaskFilters = ({ filters, changeFilter }) => {
  return (
    <div className="task-filters">
      <input
        type="text"
        placeholder="Search tasks by title..."
        value={filters.search}
        onChange={(e) => changeFilter("search", e.target.value)}
      />

      <select
        value={filters.status}
        onChange={(e) => changeFilter("status", e.target.value)}
      >
        <option value="">All Status</option>
        <option value="pending">Pending</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>

      <select
        value={filters.priority}
        onChange={(e) => changeFilter("priority", e.target.value)}
      >
        <option value="">All Priorities</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <select
        value={filters.sort}
        onChange={(e) => changeFilter("sort", e.target.value)}
      >
        <option value="asc">Due Date: Earliest</option>
        <option value="desc">Due Date: Latest</option>
      </select>
    </div>
  );
};

export default TaskFilters;