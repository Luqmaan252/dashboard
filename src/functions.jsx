const Stats = ({ tasks }) => {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;

  return (
    <div className="stats">
      <div className="card">
        <p>Total Tasks</p>
        <h2>{total}</h2>
      </div>

      <div className="card">
        <p>Completed</p>
        <h2>{completed}</h2>
      </div>

      <div className="card">
        <p>Pending</p>
        <h2>{pending}</h2>
      </div>
    </div>
  );
};

export default Stats;
