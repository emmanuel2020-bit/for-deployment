import React, { useState, useEffect } from "react";
import "./forms.css";

const ProfileForm = ({ initialProfile, onSave, onCancel }) => {
  const [profile, setProfile] = useState({
    specialty: "",
    phone: "",
    // Add other fields from the Barber model you want to be editable
  });
  const [error, setError] = useState(null);

  useEffect(() => {
    if (initialProfile) {
      setProfile({
        specialty: initialProfile.specialty || "",
        phone: initialProfile.phone || "",
      });
    }
  }, [initialProfile]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prevProfile) => ({
      ...prevProfile,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!profile.specialty || !profile.phone) {
      setError("Please fill out all fields.");
      return;
    }
    setError(null);
    onSave(profile);
  };

  return (
    <div className="profile-form form-container">
      <h3>Edit Your Profile</h3>
      <form onSubmit={handleSubmit}>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <div className="form-group">
          <label htmlFor="specialty">Specialty</label>
          <input
            type="text"
            id="specialty"
            name="specialty"
            value={profile.specialty}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input
            type="text"
            id="phone"
            name="phone"
            value={profile.phone}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Save Changes
          </button>
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProfileForm;
