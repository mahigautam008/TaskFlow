import { useNavigate } from "react-router-dom";

function BoardCard({
  title,
  tasks,
  progress,
  members
}) {

  const navigate = useNavigate();

  return (

    <div className="board-card">

      <h3>{title}</h3>

      <p>{tasks}</p>

      <div className="progress-bar">

        <div
          className="progress-fill"
          style={{
            width: progress
          }}
        ></div>

      </div>

      <small>{progress} Completed</small>

      <p>{members}</p>

      <button
        className="open-btn"
        onClick={() => navigate("/board/1")}
      >
        Open Board →
      </button>

    </div>

  );
}

export default BoardCard;