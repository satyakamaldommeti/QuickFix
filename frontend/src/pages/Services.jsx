import { useEffect, useState } from "react";
import ServiceCard from "../components/ServiceCard";
import { getServices } from "../services/api";

function Services() {

  const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getServices()
      .then((response) => {
        setServices(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="page-container">

      <div className="page-heading">
        <span>OUR SERVICES</span>
        <h1>Explore Our Services</h1>
        <p>Find the right professional for your home.</p>
      </div>

      <input
        type="text"
        placeholder="Search services..."
        className="search-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredServices.length === 0 ? (

        <p className="empty-message">
          No matching services found.
        </p>

      ) : (

        <div className="service-grid">

          {filteredServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
            />
          ))}

        </div>

      )}

    </section>
  );
}

export default Services;