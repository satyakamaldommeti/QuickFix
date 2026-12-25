import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ServiceCard from "../components/ServiceCard";
import { getServices } from "../services/api";

function Home() {

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getServices()
      .then((response) => {
        setServices(response.data);
      })
      .catch((error) => {
        console.error("Unable to load services:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div>

      <section className="hero">

        <div className="hero-content">

          <span className="hero-tag">
            YOUR HOME, OUR PRIORITY
          </span>

          <h1>
            Home Services Made
            <span> Simple & Reliable.</span>
          </h1>

          <p>
            Find trusted professionals for all your home
            service needs. Book easily and enjoy hassle-free
            services.
          </p>

          <Link to="/services" className="primary-button">
            Explore Services →
          </Link>

        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800"
            alt="Home cleaning service"
          />
        </div>

      </section>

      <section className="features">

        <div>
          <h3>✓ Trusted Professionals</h3>
          <p>Reliable service providers.</p>
        </div>

        <div>
          <h3>✓ Easy Booking</h3>
          <p>Book services in minutes.</p>
        </div>

        <div>
          <h3>✓ Affordable Pricing</h3>
          <p>Transparent service prices.</p>
        </div>

      </section>

      <section className="services-section">

        <div className="section-heading">

          <div>
            <span>OUR SERVICES</span>
            <h2>What do you need today?</h2>
          </div>

          <Link to="/services">
            View All →
          </Link>

        </div>

        {loading ? (
          <p>Loading services...</p>
        ) : services.length === 0 ? (
          <p>No services available yet.</p>
        ) : (

          <div className="service-grid">

            {services.slice(0, 6).map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
              />
            ))}

          </div>

        )}

      </section>

      <section className="cta">

        <h2>Need a service today?</h2>

        <p>
          Get your home services booked without any hassle.
        </p>

        <Link to="/services" className="primary-button">
          Book Your Service
        </Link>

      </section>

    </div>
  );
}

export default Home;