import React, { useState, useEffect } from "react";
import { getServices } from "../services/api";
import { Link } from "react-router-dom";
import "./HomePage.css";

const HomePage = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await getServices();
        if (response.data && Array.isArray(response.data.services)) {
          setServices(response.data.services.slice(0, 3)); // Show first 3
        }
      } catch (error) {
        console.error("Failed to fetch services", error);
      }
    };
    fetchServices();
  }, []);

  return (
    <div className="homepage">
      <header className="hero-section">
        <div className="hero-content">
          <h1>Welcome to The Modern Barber</h1>
          <p>Your destination for premium grooming services.</p>
          <Link to="/appointments" className="cta-button">
            Book Now
          </Link>
        </div>
      </header>

      <section className="about-section">
        <h2>About Us</h2>
        <p>
          The Modern Barber is more than just a barbershop; it's a sanctuary for
          the modern man. We are dedicated to providing the highest quality
          grooming services in a relaxed and sophisticated atmosphere. Our team
          of skilled barbers is passionate about their craft and committed to
          making you look and feel your best.
        </p>
      </section>

      <section className="services-preview">
        <h2>Our Popular Services</h2>
        <div className="services-list">
          {services.map((service) => (
            <div key={service._id} className="service-card">
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <p>
                <strong>Price:</strong> ${service.price}
              </p>
            </div>
          ))}
        </div>
        <div className="see-more-link">
          <Link to="/services">See All Services</Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
