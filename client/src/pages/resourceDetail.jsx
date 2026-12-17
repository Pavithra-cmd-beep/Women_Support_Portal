
import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const API_URL = 'http://localhost:5000/api/resources';

function ResourceDetail() {
  const { id } = useParams();

  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchResource = async () => {
      try {
        const response = await fetch(`${API_URL}/${id}`);

        if (response.status === 404) {
          throw new Error('Resource not found.');
        }

        if (!response.ok) {
          throw new Error('Unable to load resource.');
        }

        const data = await response.json();
        setResource(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchResource();
  }, [id]);

  if (loading) {
    return (
      <div className="resources-container">
        <p>Loading resource details...</p>
      </div>
    );
  }

  if (error || !resource) {
    return (
      <div className="resources-container">
        <h2>{error || 'Resource Not Found'}</h2>
        <Link to="/resources">Back to Resources</Link>
      </div>
    );
  }

  return (
    <div className="resources-page">
      <section className="resources-header">
        <p className="section-tag">{resource.category}</p>
        <h1>{resource.title}</h1>
        <p>Explore information and support available through SheRise.</p>
      </section>

      <section className="resources-container">
        <div className="resource-card">
          <span className="resource-category">
            {resource.category}
          </span>

          <h3>{resource.title}</h3>

          <p>{resource.description}</p>

          {resource.contactNumber && (
            <p>
              <strong>Contact Number:</strong> {resource.contactNumber}
            </p>
          )}

          {resource.websiteLink && (
            <p>
              <strong>Website:</strong>{' '}
              <a
                href={resource.websiteLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit Website
              </a>
            </p>
          )}

          <Link to="/resources">
            ← Back to Resources
          </Link>
        </div>
      </section>
    </div>
  );
}

export default ResourceDetail;
