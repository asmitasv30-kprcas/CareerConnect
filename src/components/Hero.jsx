import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <img
          src="/logo.png"
          alt="CareerConnect"
          className="hero-logo"
        />

        <h1>CareerConnect</h1>

        <h3>
          Connecting Talent with Opportunity
        </h3>

        <p>
          Discover exciting career opportunities
          from leading companies across India.
          Build your future with confidence and
          connect with employers who value your
          skills and ambition.
        </p>

      </div>

    </section>
  );
}

export default Hero;