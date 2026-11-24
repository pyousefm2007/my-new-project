import "./Hero.css";

function Hero() {
  return (
    <section className="hero-fluid">
      <div className="hero-content">

        <span className="hero-badge">
          ● NEXT-GEN SHOP OPERATING SYSTEM
        </span>

        <h1>
          The All-In-One Auto
          Repair Software That
          Drives <span>Real Growth</span>.
        </h1>

        <p>
          Purpose-built for modern auto repair shops, independent garages,
            and multi-location service centers. Streamline workflow, empower
          technicians, and delight car owners with faster turnarounds.
        </p>

        <div className="hero-rating">
           ⭐⭐⭐⭐⭐
            <strong>4.9/5 from 2,500+ verified auto repair shops</strong>
        </div>

        <div className="hero-buttons">
          <button className="btn-primary">
            Book a Free Demo →
          </button>

          <button className="btn-secondary">
            <i className="fa-solid fa-circle-play"></i>
            Explore Platform Tour
          </button>
        </div>

        <div className="hero-features">
          <span><i className="fa-solid fa-circle-check"></i> Zero setup downtime</span>
          <span><i className="fa-solid fa-circle-check"></i> Free data migration</span>
          <span><i className="fa-solid fa-circle-check"></i> 24/7 priority support</span>
        </div>
 </div>
  
  <div className="hero-image">
  <img src="/WhatsApp Image 2026-11-23 at 5.07.26 PM.jpeg" alt="Mekanic Platform"/>
</div>

    </section>
  );
}

export default Hero;
