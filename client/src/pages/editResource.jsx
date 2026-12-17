
import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const API_URL = "http://localhost:5000/api/resources";

function EditResource() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    contactNumber: "",
    websiteLink: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Load existing resource from MongoDB
  useEffect(() => {
    const fetchResource = async () => {
      try {
        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
          throw new Error("Unable to load resource.");
        }

        const data = await response.json();

        setFormData({
          title: data.title || "",
          category: data.category || "",
          description: data.description || "",
          contactNumber: data.contactNumber || "",
          websiteLink: data.websiteLink || ""
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchResource();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Update resource in MongoDB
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
    setSaving(true);

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
                   "Content-Type": "application/json",
                   "Authorization": `Bearer ${localStorage.getItem("adminToken")}`
                  },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update resource.");
      }

      alert("Resource updated successfully!");
      navigate("/resources");

    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="resources-container">Loading resource...</div>;
  }

  return (
    <div className="resource-form-page">
      <div className="resource-form-card">
        <p className="section-tag">SHERISE ADMIN PANEL</p>
        <h1>Edit Resource</h1>

        <p className="form-description">
          Update the details of your selected resource (ID: {id}).
        </p>

        <form onSubmit={handleSubmit}>
          <label>Resource Title *</label>
          <input
            type="text"
            name="title"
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
            value={formData.contactNumber}
            onChange={handleChange}
          />

          <label>Website Link</label>
          <input
            type="url"
            name="websiteLink"
            value={formData.websiteLink}
            onChange={handleChange}
          />

          {error && <p className="form-error">{error}</p>}

          <button
            type="submit"
            className="save-resource-btn"
            disabled={saving}
          >
            {saving ? "Updating..." : "Update Resource"}
          </button>
        </form>

        <Link to="/admin-dashboard" className="form-back-link">
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default EditResource;
