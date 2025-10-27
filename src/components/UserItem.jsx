import React from "react";

const UserItem = ({ user, onUpdateBarberStatus, onDeleteBarber }) => {
  return (
    <div className="user-item">
      <h4>
        {user.firstName} {user.lastName} ({user.username})
      </h4>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>
      {user.status && <p>Status: {user.status}</p>}

      {user.role === "barber" && (
        <div className="actions">
          {user.status !== "approved" && (
            <button
              onClick={() => onUpdateBarberStatus(user._id, "approved")}
              className="approve-btn"
            >
              Approve
            </button>
          )}
          {user.status !== "suspended" && (
            <button
              onClick={() => onUpdateBarberStatus(user._id, "suspended")}
              className="suspend-btn"
            >
              Suspend
            </button>
          )}
          <button
            onClick={() => onDeleteBarber(user._id)}
            className="delete-btn"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default UserItem;
