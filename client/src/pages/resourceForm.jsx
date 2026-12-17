
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const API_URL = "http://localhost:5000/api/resources";

function ResourceForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    contactNumber: "",
    websiteLink: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.category ||
      formData.description.trim().length < 20
    ) {
      setError(
        "Please complete all required fields. Description must contain at least 20 characters."
      );
      return;
    }

    setError("");
    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("adminToken")}`
                 },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save resource.");
      }

      alert("Resource added successfully!");
      navigate("/admin-dashboard");

    } catch (err) {
      setError(err.message || "Server connection failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="resource-form-page">
      <div className="resource-form-card">
        <p className="section-tag">SHERISE ADMIN PANEL</p>

        <h1>Add New Resource</h1>

        <p className="form-description">
          Enter the details of the new women support resource.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Resource Title *</label>
          <input
            type="text"
            name="title"
            placeholder="Enter resource title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <label>Category *</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="Women's Rights">Women's Rights</option>
            <option value="Government Schemes">Government Schemes</option>
            <option value="Helplines">Helplines</option>
            <option value="Support Organizations">Support Organizations</option>
          </select>

          <label>Description *</label>
          <textarea
            name="description"
            placeholder="Enter resource description (minimum 20 characters)"
            value={formData.description}
            onChange={handleChange}
            rows="5"
            minLength="20"
            required
          />

          <label>Contact Number</label>
          <input
            type="tel"
            name="contactNumber"
            placeholder="Enter contact number"
            value={formData.contactNumber}
            onChange={handleChange}
          />

          <label>Website Link</label>
          <input
            type="url"
            name="websiteLink"
            placeholder="https://example.com"
            value={formData.websiteLink}
            onChange={handleChange}
          />

          {error && <p className="form-error">{error}</p>}

          <button
            type="submit"
            className="save-resource-btn"
            disabled={loading}
          >
            {loading ? "Saving..." : "Save Resource"}
          </button>
        </form>

        <Link to="/admin-dashboard" className="form-back-link">
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default ResourceForm;
