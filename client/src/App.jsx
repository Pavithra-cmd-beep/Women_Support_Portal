
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Resource from './pages/resource';
import ResourceDetail from './pages/resourceDetail';
import AdminLogin from './pages/adminLogin';
import AdminDashboard from './pages/adminDashboard';
import ResourceForm from './pages/resourceForm';
import EditResource from './pages/editResource';

import ProtectedRoute from './components/ProtectedRoute';

import './App.css';

function Home() {
  const categories = [
    { icon: '⚖️', title: "Women's Rights", description: 'Learn about rights, equality and legal awareness.' },
    { icon: '🏛️', title: 'Government Schemes', description: 'Discover government support programmes.' },
    { icon: '📞', title: 'Helplines', description: 'Find official assistance and helpline information.' },
    { icon: '🤝', title: 'Support Organizations', description: 'Explore organizations offering support.' }
  ];

  return (
    <div className="app">
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">EMPOWER • EDUCATE • ELEVATE</p>
          <h1>Every Woman Deserves <span>To Rise.</span></h1>
          <p>
            SheRise helps women discover information about their
            rights, government schemes, helplines and support organizations.
          </p>
          <a href="/resources" className="primary-btn">
            Explore Resources →
          </a>
        </div>
      </section>

      <section className="categories" id="categories">
        <p className="section-tag">EXPLORE OUR RESOURCES</p>
        <h2>How Can We Help You?</h2>
        <p className="section-description">
          Find the information and support you need.
        </p>

        <div className="category-grid">
          {categories.map((item) => (
            <div className="category-card" key={item.title}>
              <div className="category-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <a href="/resources">Explore →</a>
            </div>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <h2>About SheRise</h2>
        <p>
          Our mission is to make reliable information accessible
          and create awareness about resources available to women.
        </p>
      </section>
    </div>
  );
}

function Navbar() {
  return (
    <nav className="navbar">
      <a href="/" className="logo">SheRise<span>.</span></a>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/resources">Resources</a>
        <a href="/#about">About</a>
      </div>

      <a href="/admin-login" className="admin-btn">
        Admin Login
      </a>
    </nav>
  );
}

function Footer() {
  return (
    <footer>
      <h2>SheRise.</h2>
      <p>Empowering Women. Building a Better Tomorrow.</p>
      <p>© 2026 SheRise. All Rights Reserved.</p>
    </footer>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/admin-login" element={<AdminLogin />} />

        <Route path="/resources" element={<Resource />} />

        <Route
          path="/resources/:id"
          element={<ResourceDetail />}
        />

        {/* Protected Admin Pages */}

        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin-add-resource"
          element={
            <ProtectedRoute>
              <ResourceForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin-edit-resource/:id"
          element={
            <ProtectedRoute>
              <EditResource />
            </ProtectedRoute>
          }
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
