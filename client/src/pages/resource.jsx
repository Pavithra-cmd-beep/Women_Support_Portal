
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api/resources';

const categories = [
  'All Categories',
  "Women's Rights",
  'Government Schemes',
  'Helplines',
  'Support Organizations'
];

function Resource() {
  const [resources, setResources] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All Categories');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error('Failed to fetch resources.');
        }

        const data = await response.json();
        setResources(data);
      } catch (err) {
        setError('Unable to load resources. Please check your backend server.');
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, []);

  const filteredResources = resources.filter((resource) => {
    const matchesSearch = resource.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === 'All Categories' ||
      resource.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="resources-page">

      <section className="resources-header">
        <p className="section-tag">SHE RISE RESOURCES</p>
        <h1>Explore Our Resources</h1>
        <p>
          Find helpful information, guidance and support
          in one place.
        </p>
      </section>

      <section className="resources-container">

        <div className="resource-filters">
          <input
            type="text"
            placeholder="Search resources by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {loading && <p>Loading resources...</p>}

        {error && <p className="form-error">{error}</p>}

        {!loading && !error && (
          <>
            <p className="resource-count">
              Showing {filteredResources.length} resources
            </p>

            <div className="resource-grid">
              {filteredResources.map((resource) => (
                <div className="resource-card" key={resource._id}>
                  <span className="resource-category">
                    {resource.category}
                  </span>

                  <h3>{resource.title}</h3>

                  <p>{resource.description}</p>

                  <Link to={`/resources/${resource._id}`}>
                    View Details →
                  </Link>
                </div>
              ))}
            </div>

            {filteredResources.length === 0 && (
              <div className="no-results">
                <h3>No resources found</h3>
                <p>Try another search or category.</p>
              </div>
            )}
          </>
        )}

      </section>
    </div>
  );
}

export default Resource;
