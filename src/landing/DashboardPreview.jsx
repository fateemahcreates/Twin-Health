import "../styles/DashboardPreview.css";

function DashboardPreview() {
  return (
    <section id="dashboard-preview" className="dashboard-preview">

      <div className="dashboard-header">

        <span className="section-tag">
          PRODUCT EXPERIENCE
        </span>

        <h2>
          Built to help you understand
          your body every day.
        </h2>

        <p>
          A personalized dashboard that transforms
          cycle data into meaningful health insights.
        </p>

      </div>

      <div className="dashboard-mockup">

        <div className="dashboard-sidebar">
          <h4>Twin Health</h4>

          <ul>
            <li>Dashboard</li>
            <li>Cycle</li>
            <li>Insights</li>
            <li>Mood</li>
            <li>Nutrition</li>
          </ul>
        </div>

        <div className="dashboard-main">

          <div className="welcome-card">
            <span>Today</span>

            <h3>Ovulation Phase</h3>

            <p>
              Energy and focus are expected
              to remain high today.
            </p>
          </div>

          <div className="stats-grid">

            <div className="stat-card">
              <h4>Energy</h4>
              <span>92%</span>
            </div>

            <div className="stat-card">
              <h4>Mood</h4>
              <span>Positive</span>
            </div>

            <div className="stat-card">
              <h4>Sleep</h4>
              <span>8.2 hrs</span>
            </div>

            <div className="stat-card">
              <h4>Cycle Day</h4>
              <span>14</span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default DashboardPreview;