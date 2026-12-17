
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const API_URL = "http://localhost:5000/api/resources";

function AdminDashboard() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const categories = [
    "Women's Rights",
    "Government Schemes",
    "Helplines",
    "Support Organizations"
  ];

  // Admin Logout
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminInfo");

    navigate("/admin-login", { replace: true });
  };

  // Load resources from MongoDB
  const fetchResources = async () => {
    try {
      setError("");
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to load resources.");
      }

      const data = await response.json();
      setResources(data);
    } catch (err) {
      setError("Unable to connect to the backend. Please check your server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  // Count resources in each category
  const getCount = (category) =>
    resources.filter((item) => item.category === category).length;

  // Delete resource from MongoDB
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this resource?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete resource.");
      }

      setResources((previousResources) =>
        previousResources.filter((resource) => resource._id !== id)
      );

      alert("Resource deleted successfully!");
    } catch (err) {
      alert(err.message || "Something went wrong.");
    }
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <p className="section-tag">SHERISE ADMIN PANEL</p>
          <h1>Admin Dashboard</h1>
          <p>Manage your women support and awareness resources.</p>
        </div>

        <div>
          <Link to="/" className="dashboard-home-btn">
            Back to Home
          </Link>

          <button
            className="delete-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>

      <div className="dashboard-container">
        <div className="dashboard-summary">
          <div className="summary-card total-card">
            <h3>Total Resources</h3>
            <h2>{resources.length}</h2>
          </div>

          {categories.map((category) => (
            <div className="summary-card" key={category}>
              <h3>{category}</h3>
              <h2>{getCount(category)}</h2>
            </div>
          ))}
        </div>

        <div className="dashboard-section">
          <div className="dashboard-section-header">
            <div>
              <h2>Manage Resources</h2>
              <p>View the resources currently available.</p>
            </div>

            <Link
              to="/admin-add-resource"
              className="add-resource-btn"
            >
              + Add Resource
            </Link>
          </div>

          <div className="dashboard-table-wrapper">
            {loading && <p>Loading resources...</p>}

            {error && <p className="form-error">{error}</p>}

            {!loading && !error && (
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Resource Title</th>
                    <th>Category</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {resources.map((resource) => (
                    <tr key={resource._id}>
                      <td>{resource._id.slice(-6)}</td>
                      <td>{resource.title}</td>
                      <td>{resource.category}</td>
                      <td>
                        <Link
                          to={`/admin-edit-resource/${resource._id}`}
                          className="edit-btn"
                        >
                          Edit
                        </Link>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(resource._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {!loading && !error && resources.length === 0 && (
              <p>No resources available. Click Add Resource to create one.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
