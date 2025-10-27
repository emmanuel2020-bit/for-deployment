import React, { useState, useEffect } from "react";
import { getAllUsers, updateBarberStatus, deleteBarber } from "../services/api";
import UserList from "../components/UserList";

const AdminDashboardPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await getAllUsers();
      setUsers(response.data);
    } catch (err) {
      setError("Failed to fetch users. Please try again later.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleUpdateBarberStatus = async (id, status) => {
    try {
      await updateBarberStatus(id, status);
      fetchUsers(); // Refresh users list
    } catch (err) {
      setError("Failed to update barber status.");
      console.error(err);
    }
  };

  const handleDeleteBarber = async (id) => {
    try {
      await deleteBarber(id);
      fetchUsers(); // Refresh users list
    } catch (err) {
      setError("Failed to delete barber.");
      console.error(err);
    }
  };

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>
        Welcome to the admin panel. Here you can manage users, appointments, and
        services.
      </p>

      {loading && <p>Loading users...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {!loading && !error && (
        <UserList
          users={users}
          onUpdateBarberStatus={handleUpdateBarberStatus}
          onDeleteBarber={handleDeleteBarber}
        />
      )}
    </div>
  );
};

export default AdminDashboardPage;
