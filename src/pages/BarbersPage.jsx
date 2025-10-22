import React, { useState, useEffect } from "react";
import { getBarbers } from "../services/api";
import "./ServicesPage.css"; // Re-using the same CSS file

const BarbersPage = () => {
  const [barbers, setBarbers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBarbers = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await getBarbers();
        if (response.data && Array.isArray(response.data.barbers)) {
          setBarbers(response.data.barbers);
        } else {
          setError(
            "The data received from the server was not in the expected format."
          );
        }
      } catch (err) {
        setError("Failed to load barbers. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchBarbers();
  }, []);

  if (loading) {
    return <div>Loading barbers...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="barbers-page">
      <h1>Our Barbers</h1>
      <div className="barbers-list">
        {barbers.length > 0 ? (
          barbers.map((barber) => (
            <div key={barber._id} className="barber-card">
              <h2>
                {barber.firstName} {barber.lastName}
              </h2>
              <p>Specialty: {barber.specialty}</p>
              <p>Experience: {barber.experience} years</p>
              <p>Rating: {barber.rating}</p>
            </div>
          ))
        ) : (
          <p>No barbers found.</p>
        )}
      </div>
    </div>
  );
};

export default BarbersPage;
