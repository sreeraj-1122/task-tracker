const StatCard = ({ title, count, color }) => {
  return (
    <div className="stat-card">
      <div className={`stat-indicator ${color}`} />

      <div>
        <p>{title}</p>
        <h2>{count}</h2>
      </div>
    </div>
  );
};

export default StatCard;