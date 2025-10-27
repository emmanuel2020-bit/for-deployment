import React from "react";

const AppointmentItem = ({ appointment, onUpdateStatus }) => {
  const handleUpdateStatus = (newStatus) => {
    onUpdateStatus(appointment._id, newStatus);
  };

  const clientName = appointment.customer
    ? `${appointment.customer.firstName} ${appointment.customer.lastName}`
    : "A client";
  const serviceName = appointment.service
    ? appointment.service.name
    : "A service";

  return (
    <div className="appointment-item">
      <h4>Appointment with {clientName}</h4>
      <p>Service: {serviceName}</p>
      <p>Date: {new Date(appointment.date).toLocaleDateString()}</p>
      <p>Time: {appointment.time}</p>
      <p>Status: {appointment.status}</p>

      {appointment.status === "scheduled" && (
        <div className="actions">
          <button
            onClick={() => handleUpdateStatus("completed")}
            className="complete-btn"
          >
            Mark as Completed
          </button>
          <button
            onClick={() => handleUpdateStatus("cancelled")}
            className="cancel-btn"
          >
            Cancel Appointment
          </button>
        </div>
      )}
    </div>
  );
};

export default AppointmentItem;
