import React, { useState, useEffect } from 'react';

const BookAppointment = () => {
  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [appointments, setAppointments] = useState([]);
  const [msg, setMsg] = useState('');
  
  useEffect(() => {
    // Fetch doctor data from API (replace with real endpoint)
    const fetchDoctors = async () => {
      const response = await fetch('/api/doctors');
      const data = await response.json();
      setDoctors(data);
    };
    
    fetchDoctors();
    
    // Fetch departments from doctors
    const dept = [...new Set(doctors.map(doc => doc.department))];
    setDepartments(dept);
  }, [doctors]);

  useEffect(() => {
    // Update doctors list based on selected department
    const filteredDoctors = doctors.filter(doc => doc.department === selectedDepartment);
    setDoctors(filteredDoctors);
  }, [selectedDepartment, doctors]);

  const handleDepartmentChange = (e) => {
    setSelectedDepartment(e.target.value);
  };

  const handleDoctorChange = (e) => {
    setSelectedDoctor(e.target.value);
  };

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
  };

  const handleTimeChange = (e) => {
    setSelectedTime(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // handle form submission
    const appointmentData = {
      department: selectedDepartment,
      doctor: selectedDoctor,
      date: selectedDate,
      time: selectedTime,
    };
    console.log('Appointment Submitted:', appointmentData);
    setMsg('Appointment confirmed successfully!');
  };

  return (
    <div className="d-flex">
      <Sidebar />
      <main className="main-content flex-grow-1">
        <TopBar title="Book Appointment" />
        <section className="booking-section">
          <h1>Book a New Appointment</h1>
          <p className="subtitle">Select your department, doctor, date, and time slot to schedule your consultation.</p>
          
          {msg && (
            <div className={`alert ${msg.includes('Error') ? 'alert-danger' : 'alert-success'}`}>
              {msg}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="booking-form">
              <div className="form-column">
                <h3>Select Department</h3>
                <select
                  value={selectedDepartment}
                  onChange={handleDepartmentChange}
                  className="form-select"
                  required
                >
                  <option value="">Choose Department</option>
                  {departments.map((dept, index) => (
                    <option key={index} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>

              <div className="form-column">
                <h3>Choose Doctor</h3>
                <select
                  value={selectedDoctor}
                  onChange={handleDoctorChange}
                  className="form-select"
                  required
                >
                  <option value="">Choose Doctor</option>
                  {doctors.map((doctor, index) => (
                    <option key={index} value={doctor.name}>{doctor.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-column">
                <h3>Select Date</h3>
                <select
                  value={selectedDate}
                  onChange={handleDateChange}
                  className="form-select"
                  required
                >
                  <option value="">Choose Date</option>
                  {/* Populate available dates based on selected doctor */}
                </select>
              </div>

              <div className="form-column">
                <h3>Select Time</h3>
                <select
                  value={selectedTime}
                  onChange={handleTimeChange}
                  className="form-select"
                  required
                >
                  <option value="">Choose Time Slot</option>
                  {/* Populate available time slots based on selected date */}
                </select>
              </div>
            </div>

            <button className="confirm-btn">Confirm Appointment</button>
          </form>
        </section>

        <AppointmentsTable appointments={appointments} />
      </main>
    </div>
  );
};

const Sidebar = () => {
  return (
    <nav className="sidebar">
      <div>
        <div className="text-center">
          <img src="/images/logo.jpg" alt="MediCure Logo" />
        </div>
        <ul className="nav flex-column mt-4">
          <li><a className="nav-link" href="/patient/dashboard"><i className="bi bi-speedometer2 me-2"></i>Dashboard</a></li>
          <li><a className="nav-link active" href="/patient/bookappointments"><i className="bi bi-calendar-check me-2"></i>Book Appointment</a></li>
          <li><a className="nav-link" href="/patient/admission/list"><i className="bi bi-file-earmark-medical me-2"></i>Medical Records</a></li>
          <li><a className="nav-link" href="/patient/admission"><i className="bi bi-person-plus me-2"></i>Admit Records</a></li>
        </ul>
      </div>
      <div className="text-center mt-4">
        <a href="/api/auth/logout" className="btn btn-outline-light w-100"><i className="bi bi-box-arrow-right me-2"></i>Logout</a>
      </div>
    </nav>
  );
};

const TopBar = ({ title }) => {
  return (
    <div className="top-bar">
      <h5 className="mb-0">{title}</h5>
      <i className="bi bi-person-circle fs-4 text-muted"></i>
    </div>
  );
};

const AppointmentsTable = ({ appointments }) => {
  return (
    <section className="appointments-section">
      <h2>My Appointments</h2>
      <p className="subtitle">Overview of your upcoming, completed, and cancelled appointments.</p>

      <div className="table-responsive">
        <table className="table table-hover align-middle text-center">
          <thead>
            <tr>
              <th>Doctor</th>
              <th>Department</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.length > 0 ? (
              appointments.map((appointment, index) => (
                <tr key={index}>
                  <td>{appointment.doctor}</td>
                  <td>{appointment.department}</td>
                  <td>{new Date(appointment.date).toLocaleDateString()}</td>
                  <td>{appointment.time}</td>
                  <td>
                    {appointment.status === 'confirmed' && (
                      <span className="badge bg-info text-dark">Confirmed</span>
                    )}
                    {appointment.status === 'completed' && (
                      <span className="badge bg-success">Completed</span>
                    )}
                    {appointment.status !== 'confirmed' && appointment.status !== 'completed' && (
                      <span className="badge bg-danger">{appointment.status}</span>
                    )}
                  </td>
                  <td>
                    {appointment.status === 'Pending' && (
                      <>
                        <button className="btn btn-warning btn-sm">Cancel</button>
                        <form action={`/patient/appoint/${appointment._id}/delete`} method="post" className="d-inline">
                          <button className="btn btn-danger btn-sm">Delete</button>
                        </form>
                      </>
                    )}
                    {appointment.status !== 'Pending' && <em>No actions</em>}
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="6" className="text-muted">No appointments available.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default BookAppointment;
