import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero">

      {/* LEFT SIDE */}

      <div className="hero-left">

        <span className="hero-badge">
          AI-POWERED CYCLE INTELLIGENCE
        </span>

        <h1 className="hero-title">
          Understand your cycle.
          <br />
          Master your health.
        </h1>

        <p className="hero-description">
          Twin Health is an AI-powered women's health platform
          that transforms hormonal patterns into personalized
          daily insights, symptom predictions, wellness
          recommendations, and cycle intelligence.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">
            Start Free
          </button>

          <button className="secondary-btn">
            Watch Demo
          </button>
        </div>

        <div className="trust-row">
          <span>✓ Personalized Insights</span>
          <span>✓ Science-backed Recommendations</span>
          <span>✓ Private & Secure</span>
        </div>

      </div>

      {/* RIGHT SIDE */}

      <div className="hero-right">

        <div className="dashboard-preview">

          {/* Header */}

          <div className="dashboard-header">
            <h4>Twin Health AI</h4>

            <div className="cycle-day">
              Day 14
            </div>
          </div>

          {/* Current Phase */}

          <div className="phase-card">
            <div>
              <span className="card-label">
                Current Phase
              </span>

              <h3>Ovulation</h3>

              <p>
                Peak energy window detected
              </p>
            </div>

            <div className="phase-score">
              92%
            </div>
          </div>

          {/* Hormone Chart */}

          <div className="chart-card">

            <div className="chart-header">
              <span>Hormone Trend</span>
            </div>

            <div className="chart-placeholder">

              <div className="chart-line"></div>

              <div className="chart-dots">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>

            </div>

          </div>

          {/* Metrics */}

          <div className="stats-grid">

            <div className="mini-card">
              <span>Energy</span>
              <h4>92%</h4>
            </div>

            <div className="mini-card">
              <span>Mood</span>
              <h4>Positive</h4>
            </div>

            <div className="mini-card">
              <span>Sleep</span>
              <h4>8.6h</h4>
            </div>

            <div className="mini-card">
              <span>Water Intake</span>
              <h4>2.1L</h4>
            </div>

          </div>

          {/* Prediction */}

          <div className="prediction-card">

            <div>
              <span className="card-label">
                Next Ovulation
              </span>

              <h4>2 Days</h4>
            </div>

            <div className="prediction-dot"></div>

          </div>

          {/* Recommendation */}

          <div className="recommendation-card">

            <h5>
              Today's Recommendation
            </h5>

            <p>
              High energy window detected.
              Prioritize workouts, focused work,
              and important decision making.
            </p>

          </div>

        </div>

        {/* Floating Phase Pills */}

        <div className="floating-card menstrual">
          Menstrual
        </div>

        <div className="floating-card follicular">
          Follicular
        </div>

        <div className="floating-card ovulation">
          Ovulation
        </div>

        <div className="floating-card luteal">
          Luteal
        </div>

      </div>

    </section>
  );
}

export default Hero;