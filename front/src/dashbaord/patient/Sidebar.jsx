// Sidebar Component
const Sidebar = () => (
  <nav className="sidebar">
    <div>
      <div className="text-center">
        <img src="/images/logo.jpg" alt="MediCure Logo" />
      </div>
      <ul className="nav flex-column mt-4">
        <li><a className="nav-link active" href="/patient/dashboard"><i className="bi bi-speedometer2 me-2"></i>Dashboard</a></li>
        <li><a className="nav-link" href="/patient/bookappointments"><i className="bi bi-calendar-check me-2"></i>Book Appointment</a></li>
        <li><a className="nav-link" href="/patient/admission/list"><i className="bi bi-file-earmark-medical me-2"></i>Medical Records</a></li>
        <li><a className="nav-link" href="/patient/admission"><i className="bi bi-person-plus me-2"></i>Admit Records</a></li>
      </ul>
    </div>
    <div className="text-center mt-3">
      <a href="/api/auth/logout" className="logout-btn w-100"><i className="bi bi-box-arrow-right me-2"></i>Logout</a>
    </div>
  </nav>
);

// Top Bar
const TopBar = ({ title }) => (
  <div className="top-bar d-flex justify-content-between align-items-center mb-4">
    <h5><i className="bi bi-journal-medical me-2 text-primary"></i>{title}</h5>
    <div className="d-flex align-items-center gap-3">
      <i className="bi bi-person-circle fs-4 text-muted"></i>
      <a className="text-decoration-none text-danger fw-semibold" href="/api/auth/logout">
        <i className="bi bi-box-arrow-right me-1"></i>Logout
      </a>
    </div>
  </div>
);

// Reusable form components
const Section = ({ title, children }) => (
  <section className="form-section mb-4">
    <h2 className="text-primary fs-5 fw-semibold mb-3">{title}</h2>
    {children}
  </section>
);

const Input = ({ label, type = "text", name, value, onChange }) => (
  <div className="form-group flex-grow-1 mb-3">
    <label htmlFor={name}>{label}</label>
    <input
      type={type}
      id={name}
      name={name}
      className="form-control"
      value={value}
      onChange={onChange}
    />
  </div>
);

const Select = ({ label, name, value, onChange, children }) => (
  <div className="form-group flex-grow-1 mb-3">
    <label htmlFor={name}>{label}</label>
    <select
      id={name}
      name={name}
      className="form-select"
      value={value}
      onChange={onChange}
    >
      {children}
    </select>
  </div>
);

const Textarea = ({ label, name, value, onChange }) => (
  <div className="form-group mb-3">
    <label htmlFor={name}>{label}</label>
    <textarea
      id={name}
      name={name}
      className="form-control"
      value={value}
      onChange={onChange}
    />
  </div>
);
