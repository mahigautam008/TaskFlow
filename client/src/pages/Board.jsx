<div className="board-header">

<h2>College Project</h2>

<button className="add-btn">

+ New Task

</button>

</div>
function BoardCard({ title }) {
  return (
    <div className="board-card">

      <h3>{title}</h3>

      <p>Manage your tasks efficiently.</p>

      <button className="open-btn">
        Open Board →
      </button>

    </div>
  );
}

export default BoardCard;