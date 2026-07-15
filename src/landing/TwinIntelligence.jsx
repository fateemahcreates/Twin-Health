import "../styles/TwinIntelligence.css";

function TwinIntelligence() {
  return (
    <section id="twin-intelligence" className="twin-section">

      <div className="twin-header">
        <span className="section-tag">
          TWIN INTELLIGENCE
        </span>

        <h2>
          Daily insights tailored
          to your cycle.
        </h2>

        <p>
          Twin Health combines cycle awareness,
          wellness signals, and behavioral patterns
          to deliver meaningful daily guidance.
        </p>
      </div>

      <div className="twin-grid">

        <div className="twin-card large-card">
          <span className="card-label">
            TODAY'S INTELLIGENCE
          </span>

          <h3>
            Your energy levels are expected to peak.
          </h3>

          <p>
            Rising estrogen levels may contribute
            to stronger focus, confidence, and
            physical performance today.
          </p>

          <ul>
            <li>✓ Best time for workouts</li>
            <li>✓ Schedule important meetings</li>
            <li>✓ Prioritize deep work</li>
          </ul>
        </div>

        <div className="twin-card">
          <span className="card-label">
            MOOD FORECAST
          </span>

          <h3>Positive & Focused</h3>

          <p>
            Emotional resilience and motivation
            are expected to remain strong.
          </p>
        </div>

        <div className="twin-card">
          <span className="card-label">
            NUTRITION
          </span>

          <h3>Nutrition Guidance</h3>

          <p>
            Focus on hydration and balanced
            protein intake to support energy.
          </p>
        </div>

        <div className="twin-card">
          <span className="card-label">
            SELF-CARE
          </span>

          <h3>Suggested Activity</h3>

          <p>
            Outdoor movement and light exercise
            may help maintain energy and mood.
          </p>
        </div>

      </div>

    </section>
  );
}

export default TwinIntelligence;