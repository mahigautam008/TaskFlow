const user = JSON.parse(localStorage.getItem("user"));
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import BoardCard from "../components/BoardCard";
import TaskCard from "../components/TaskCard";

function Dashboard() {
  return (
    <div className="dashboard">

      <Sidebar />

      <div className="dashboard-main">

        <Navbar />

        <div className="dashboard-content">

          {/* Welcome Section */}

          <section className="welcome-section">

            <div>

              <h1>Good to See You, {user?.fullName} 👋</h1>

<p>
  Track your work and stay ahead of deadlines.
</p>

            </div>

            <button className="create-board-btn">
              + Create Board
            </button>

          </section>

          {/* Stats */}

          <section className="stats-grid">

            <StatCard
  title="Projects"
  value="05"
  icon="📂"
/>

<StatCard
  title="Assignments"
  value="24"
  icon="📝"
/>

<StatCard
  title="Finished"
  value="18"
  icon="🎯"
/>

<StatCard
  title="In Progress"
  value="06"
  icon="🚀"
/>
          </section>

          {/* Middle Section */}

          <section className="middle-section">

            {/* Left */}

            <div className="left-panel">

              <div className="section-title">

                <h2>Active Boards</h2>

                <button>View All</button>

              </div>

              <div className="boards-grid">

               <BoardCard
  title="Smart Attendance System"
  tasks="15 Tasks"
  progress="80%"
  members="4 Members"
/>

<BoardCard
  title="Interview Preparation"
  tasks="10 Tasks"
  progress="60%"
  members="2 Members"
/>

<BoardCard
  title="Weekly Objectives"
  tasks="8 Tasks"
  progress="40%"
  members="1 Member"
/>

              </div>

              <div className="section-title">

                <h2>Recent Tasks</h2>

              </div>

              <div className="task-list">

                <TaskCard
  title="Design User Dashboard"
  priority="High"
  status="In Progress"
/>

<TaskCard
  title="Improve User Experience"
  priority="Medium"
  status="Completed"
/>

<TaskCard
  title="Integrate Database"
  priority="High"
  status="Pending"
/>

<TaskCard
  title="Finalize Project Report"
  priority="Medium"
  status="Pending"
/>

              </div>

            </div>

            {/* Right */}

            <div className="right-panel">

              <div className="progress-widget">

                <h3>Project Progress</h3>

<div className="progress-circle">
  <span>88%</span>
</div>

<p>22 of 25 Tasks Completed</p>

              </div>

              <div className="activity-widget">

                <h3>Recent Activity</h3>

<ul>

  <li>
    ✅ Workspace Updated
    <span>10 min ago</span>
  </li>

  <li>
    📂 New Project Created
    <span>30 min ago</span>
  </li>

  <li>
    👤 Profile Updated
    <span>1 hour ago</span>
  </li>

  <li>
    🚀 Last Session Synced
    <span>2 hours ago</span>
  </li>

</ul>
              </div>

              <div className="deadline-widget">

                <h3>Upcoming Deadlines</h3>

                <div className="deadline-card">

                  <h4>Database Submission</h4>

                  <p>Tomorrow</p>

                </div>

                <div className="deadline-card">

                  <h4>Frontend Review</h4>

                  <p>Friday</p>

                </div>

              </div>

            </div>

          </section>

        </div>

      </div>

      {/* Floating Button */}

      <button className="floating-btn">
        +
      </button>

    </div>
  );
}

export default Dashboard;