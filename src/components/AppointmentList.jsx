import React from "react";
import AppointmentItem from "./AppointmentItem";
import "./Appointments.css";

const AppointmentList = ({ appointments, onUpdateStatus }) => {
  if (appointments.length === 0) {
    return <p>No appointments found.</p>;
  }

  return (
    <div className="appointment-list">
      <h3>Your Appointments</h3>
      {appointments.map((appointment) => (
        <AppointmentItem
          key={appointment._id}
          appointment={appointment}
          onUpdateStatus={onUpdateStatus}
        />
      ))}
    </div>
  );
};

export default AppointmentList;
