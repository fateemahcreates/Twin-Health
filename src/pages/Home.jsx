import Navbar from "../layout/Navbar";
import Hero from "../landing/Hero";
import "../styles/Home.css"
import CycleIntelligence from "../landing/CycleIntelligence"; 
import TwinIntelligence from "../landing/TwinIntelligence"; 
import DashboardPreview from "../landing/DashboardPreview"
import Testimonials from "../landing/Testimonials";
import Footer from "../layout/Footer";

function Home() {
  return (
    <div className="home-page">
      <Navbar />
      <Hero />
      <CycleIntelligence/>
      <TwinIntelligence/>
      <DashboardPreview/>
      <Testimonials />
      <Footer/>
      
    </div>
  );
}

export default Home;