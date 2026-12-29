import StatCard from "./StatCard";

const TaskSummary = ({ summary }) => {
  const counts = {
    pending: 0,
    "in-progress": 0,
    completed: 0,
  };

  if (Array.isArray(summary)) {
    summary.forEach((item) => {
      if (item._id in counts) {
        counts[item._id] = item.count;
      }
    });
  }

  const total =
    counts.pending +
    counts["in-progress"] +
    counts.completed;

  return (
    <div className="summary-grid">
      <StatCard title="Total Tasks" count={total} color="blue" />

      <StatCard
        title="Pending"
        count={counts.pending}
        color="orange"
      />

      <StatCard
        title="In Progress"
        count={counts["in-progress"]}
        color="purple"
      />

      <StatCard
        title="Completed"
        count={counts.completed}
        color="green"
      />
    </div>
  );
};

export default TaskSummary;