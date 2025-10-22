import React, { useState, useEffect } from "react";
import { getAppointments } from "../services/api";
import { Link } from "react-router-dom";
import "./AppointmentsPage.css";

const AppointmentsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        const response = await getAppointments();
        if (response.data && Array.isArray(response.data.appointments)) {
          setBookings(response.data.appointments);
        }
      } catch (err) {
        setError("Failed to fetch your bookings. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  if (loading) {
    return <div>Loading your appointments...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="appointments-page">
      <div className="header">
        <h1>My Appointments</h1>
        <Link to="/book-appointment" className="cta-button">
          Book New Appointment
        </Link>
      </div>
      {bookings.length > 0 ? (
        <div className="bookings-list">
          {bookings.map((booking) => (
            <div key={booking._id} className="booking-card">
              <h2>{booking.service.name}</h2>
              <p>
                with{" "}
                <strong>
                  {booking.barber.firstName} {booking.barber.lastName}
                </strong>
              </p>
              <p>
                on{" "}
                <strong>
                  {new Date(booking.date).toLocaleDateString()} at{" "}
                  {booking.time}
                </strong>
              </p>
              <p>
                Status:{" "}
                <span className={`status-${booking.status.toLowerCase()}`}>
                  {booking.status}
                </span>
              </p>
              <p>Price: ${booking.price}</p>
            </div>
          ))}
        </div>
      ) : (
        <p>You have no appointments. Time to book your next visit!</p>
      )}
    </div>
  );
};

export default AppointmentsPage;
