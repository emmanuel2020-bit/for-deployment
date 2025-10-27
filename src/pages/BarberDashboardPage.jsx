import React, { useState, useEffect } from "react";
import { getAppointments, updateAppointmentStatus } from "../services/api";
import AppointmentList from "../components/AppointmentList";
import ProfileForm from "../components/ProfileForm";
import { getMyBarberProfile, updateMyBarberProfile } from "../services/api";

const BarberDashboardPage = () => {
  const [appointments, setAppointments] = useState([]);
  const [profile, setProfile] = useState(null);
  const [showProfileForm, setShowProfileForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [appointmentsResponse, profileResponse] = await Promise.all([
        getAppointments(),
        getMyBarberProfile(),
      ]);
      setAppointments(appointmentsResponse.data);
      setProfile(profileResponse.data);
    } catch (err) {
      setError("Failed to fetch dashboard data. Please try again later.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleUpdateStatus = async (id, status) => {
    try {
      await updateAppointmentStatus(id, status);
      fetchDashboardData(); // Refresh all dashboard data
    } catch (err) {
      setError("Failed to update appointment status. Please try again.");
      console.error(err);
    }
  };

  const handleProfileSave = async (updatedProfile) => {
    try {
      await updateMyBarberProfile(updatedProfile);
      setShowProfileForm(false);
      fetchDashboardData(); // Refresh all data
    } catch (err) {
      setError("Failed to update profile.");
      console.error(err);
    }
  };

  return (
    <div>
      <h1>Barber Dashboard</h1>
      <p>
        Welcome to your dashboard. Here you can manage your appointments and
        profile.
      </p>

      {profile && !showProfileForm && (
        <div className="profile-summary">
          <h3>Your Profile</h3>
          <p>
            <strong>Specialty:</strong> {profile.specialty}
          </p>
          <p>
            <strong>Phone:</strong> {profile.phone}
          </p>
          <button onClick={() => setShowProfileForm(true)}>Edit Profile</button>
        </div>
      )}

      {showProfileForm && (
        <ProfileForm
          initialProfile={profile}
          onSave={handleProfileSave}
          onCancel={() => setShowProfileForm(false)}
        />
      )}

      <hr style={{ margin: "2rem 0" }} />

      {loading && <p>Loading appointments...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {!loading && !error && (
        <AppointmentList
          appointments={appointments}
          onUpdateStatus={handleUpdateStatus}
        />
      )}
    </div>
  );
};

export default BarberDashboardPage;
