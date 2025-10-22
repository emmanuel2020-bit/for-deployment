import React, { useState, useEffect } from "react";
import { getServices, getBarbers, bookAppointment } from "../services/api";
import { useNavigate } from "react-router-dom";
import "../components/forms.css";

const BookAppointmentPage = () => {
  const initialFormState = {
    service: "",
    barber: "",
    date: "",
    time: "",
    notes: "",
  };

  const [services, setServices] = useState([]);
  const [barbers, setBarbers] = useState([]);
  const [formData, setFormData] = useState(initialFormState);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  const { service, barber, date, time, notes } = formData;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const servicesResponse = await getServices();
        if (
          servicesResponse.data &&
          Array.isArray(servicesResponse.data.services)
        ) {
          setServices(servicesResponse.data.services);
        }
        const barbersResponse = await getBarbers();
        if (
          barbersResponse.data &&
          Array.isArray(barbersResponse.data.barbers)
        ) {
          setBarbers(barbersResponse.data.barbers);
        }
      } catch (error) {
        // Errors are handled by the component's error state
      }
    };
    fetchData();
  }, []);

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user || !user.token) {
        setError("You must be logged in to book an appointment.");
        return;
      }

      const selectedService = services.find((s) => s._id === service);

      if (!selectedService) {
        setError("Please select a valid service.");
        return;
      }

      const appointmentData = {
        serviceId: service,
        barberId: barber,
        date,
        time,
        notes,
      };

      await bookAppointment(appointmentData);
      setSuccess("Appointment booked successfully! Redirecting...");
      setFormData(initialFormState);

      setTimeout(() => {
        navigate("/appointments");
      }, 2000);
    } catch (err) {
      const message =
        err.response?.data?.message ||
        "Failed to book appointment. Please try again.";
      setError(message);
    }
  };

  return (
    <div className="form-container">
      <h1>Book an Appointment</h1>
      <form onSubmit={onSubmit}>
        {error && (
          <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>
        )}
        {success && (
          <div style={{ color: "green", marginBottom: "10px" }}>{success}</div>
        )}
        <div>
          <select name="service" value={service} onChange={onChange} required>
            <option value="">Select a Service</option>
            {services.map((s) => (
              <option key={s._id} value={s._id}>
                {s.name} - ${s.price}
              </option>
            ))}
          </select>
        </div>
        <div>
          <select name="barber" value={barber} onChange={onChange} required>
            <option value="">Select a Barber</option>
            {barbers.map((b) => (
              <option key={b._id} value={b._id}>
                {b.firstName} {b.lastName}
              </option>
            ))}
          </select>
        </div>
        <div>
          <input
            type="date"
            name="date"
            value={date}
            onChange={onChange}
            required
          />
        </div>
        <div>
          <input
            type="time"
            name="time"
            value={time}
            onChange={onChange}
            required
          />
        </div>
        <div>
          <textarea
            name="notes"
            value={notes}
            onChange={onChange}
            placeholder="Notes"
          ></textarea>
        </div>
        <input type="submit" value="Book Appointment" />
      </form>
    </div>
  );
};

export default BookAppointmentPage;
