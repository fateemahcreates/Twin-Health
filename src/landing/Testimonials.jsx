import "../styles/Testimonials.css";

function Testimonials() {
  return (
    <section className="testimonials">

      <div className="testimonials-header">

        <span className="section-tag">
          TRUSTED BY WOMEN
        </span>

        <h2>
          Built for real women,
          real experiences.
        </h2>

      </div>

      <div className="testimonial-grid">

        <div className="testimonial-card">
          <p>
            "For the first time, I actually understand
            why my energy changes throughout the month."
          </p>

          <div className="testimonial-user">
            <h4>Sarah M.</h4>
            <span>Product Designer</span>
          </div>
        </div>

        <div className="testimonial-card">
          <p>
            "Twin Health feels like having a health
            coach that understands my cycle."
          </p>

          <div className="testimonial-user">
            <h4>Jessica A.</h4>
            <span>Marketing Manager</span>
          </div>
        </div>

        <div className="testimonial-card">
          <p>
            "The daily insights helped me build
            healthier habits around my energy levels."
          </p>

          <div className="testimonial-user">
            <h4>Emily R.</h4>
            <span>Software Engineer</span>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Testimonials;