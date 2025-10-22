import React, { useState, useEffect } from "react";
import { getServices } from "../services/api";
import "./ServicesPage.css";

const ServicesPage = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await getServices();
        if (response.data && Array.isArray(response.data.services)) {
          setServices(response.data.services);
        } else {
          setError(
            "The data received from the server was not in the expected format."
          );
        }
      } catch (err) {
        setError("Failed to load services. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  if (loading) {
    return <div>Loading services...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="services-page">
      <h1>Our Services</h1>
      <div className="services-list">
        {services.length > 0 ? (
          services.map((service) => (
            <div key={service._id} className="service-card">
              <h2>{service.name}</h2>
              <p>{service.description}</p>
              <p>Duration: {service.duration} minutes</p>
              <p>Price: ${service.price}</p>
            </div>
          ))
        ) : (
          <p>No services found.</p>
        )}
      </div>
    </div>
  );
};

export default ServicesPage;
