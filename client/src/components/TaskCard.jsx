function TaskCard({
  title,
  priority,
  status
}) {

  return (

    <div className="task-card">

      <div>

        <h4>{title}</h4>

        <p>
          Priority :
          <strong>
            {" "}
            {priority}
          </strong>
        </p>

      </div>

      <span
        className={
          status === "Completed"
            ? "status completed"
            : status === "In Progress"
            ? "status progress"
            : "status pending"
        }
      >
        {status}
      </span>

    </div>

  );

}

export default TaskCard;