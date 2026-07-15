import "../styles/CycleIntelligence.css";

function CycleIntelligence() {
  return (
    <section id="cycle-intelligence" className="cycle-section">

     <div className="section-header">

        <span className="section-tag">
          CYCLE INTELLIGENCE
        </span>

        <h2>
          Understand every phase
          of your cycle.
        </h2>

        <p>
          Your body changes throughout the month.
          Twin Health helps you understand what to
          expect and how to work with your cycle.
        </p>

      </div>

      <div className="phase-grid">

        <div className="phase-card menstrual-card">
          <span className="phase-icon">🌙</span>

          <h3>Menstrual</h3>

          <p>
            Recovery-focused phase with lower
            energy levels and increased need
            for rest.
          </p>

          <ul>
            <li>Rest & recovery</li>
            <li>Gentle movement</li>
            <li>Hydration focus</li>
          </ul>
        </div>

        <div className="phase-card follicular-card">
          <span className="phase-icon">🌱</span>

          <h3>Follicular</h3>

          <p>
            Energy begins to rise, creating
            opportunities for growth and
            productivity.
          </p>

          <ul>
            <li>New habits</li>
            <li>Creative work</li>
            <li>Skill building</li>
          </ul>
        </div>

        <div className="phase-card ovulation-card">
          <span className="phase-icon">⚡</span>

          <h3>Ovulation</h3>

          <p>
            Peak energy, confidence and social
            engagement throughout the cycle.
          </p>

          <ul>
            <li>High performance</li>
            <li>Communication</li>
            <li>Workouts</li>
          </ul>
        </div>

        <div className="phase-card luteal-card">
          <span className="phase-icon">🌸</span>

          <h3>Luteal</h3>

          <p>
            Reflection and preparation phase
            focused on balance and wellbeing.
          </p>

          <ul>
            <li>Mindfulness</li>
            <li>Planning</li>
            <li>Self-care</li>
          </ul>
        </div>

      </div>

    </section>
  );
}

export default CycleIntelligence;