import React from "react";
import UserItem from "./UserItem";
import "./Users.css";

const UserList = ({ users, onUpdateBarberStatus, onDeleteBarber }) => {
  if (users.length === 0) {
    return <p>No users found.</p>;
  }

  return (
    <div className="user-list">
      <h3>All Users</h3>
      {users.map((user) => (
        <UserItem
          key={user._id}
          user={user}
          onUpdateBarberStatus={onUpdateBarberStatus}
          onDeleteBarber={onDeleteBarber}
        />
      ))}
    </div>
  );
};

export default UserList;
