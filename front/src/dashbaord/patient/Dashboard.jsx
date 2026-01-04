import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Dashboard.css';

const Dashboard = () => {
  
     const [data, setData] = useState({
        user: null,
        upcomingAppointment: null,
        admissions: [],
        notifications: [],
        queuePosition: null,
    });

    useEffect(() => {
        // Fetch data from the backend
        axios.get('http://localhost:4000/api/patient/dashboard')
            .then(response => {
                setData(response.data);  
                // alert(JSON.stringify(response.data));
            })
            .catch(error => {
                console.error("Error fetching dashboard data:", error);
            });
            // console.log(data);
    }, []);

  return (
    <div className="d-flex">
      {/* Sidebar */}
      <nav className="sidebar">
        <div>
          <div className="text-center">
            <img src="/images/logo.jpg" alt="MediCure Logo" />
          </div>
          <ul className="nav flex-column mt-4">
            <li>
              <Link className="nav-link active" to="/patient/dashboard">
                <i className="bi bi-speedometer2 me-2"></i>Dashboard
              </Link>
            </li>
            <li>
              <Link className="nav-link" to="/patient/bookappointments">
                <i className="bi bi-calendar-check me-2"></i>Book Appointment
              </Link>
            </li>
            <li>
              <Link className="nav-link" to="/patient/admission/list">
                <i className="bi bi-file-earmark-medical me-2"></i>Medical Records
              </Link>
            </li>
            <li>
              <Link className="nav-link" to="/patient/admission">
                <i className="bi bi-person-plus me-2"></i>Admit Records
              </Link>
            </li>
          </ul>
        </div>
        <div className="text-center">
          <Link to="/api/auth/logout" className="logout-btn w-100">
            <i className="bi bi-box-arrow-right me-2"></i>Logout
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <div className="top-bar">
          <h5>
            👋 Welcome back, <strong>{data.user || 'Patient'}</strong>
          </h5>
          <i className="bi bi-person-circle fs-3 text-muted"></i>
        </div>

        <div className="dashboard-grid">
          {/* Upcoming Appointment */}
          <div className="card">
            <h3 className="card-title">Upcoming Appointment</h3>
            {data.upcomingAppointment ? (
              <>
                <p className="text-success fw-semibold">{data.upcomingAppointment.status}</p>
                <p><strong>Date:</strong> {new Date(data.upcomingAppointment.date).toLocaleString()}</p>
                <p><strong>Doctor:</strong> {data.upcomingAppointment.doctor}</p>
                <p><strong>Department:</strong> {data.upcomingAppointment.department}</p>
              </>
            ) : (
              <p>No appointments scheduled.</p>
            )}
          </div>

          {/* My Admissions */}
          <div className="card">
            <h3 className="card-title">My Admissions</h3>
            {data.admissions && data.admissions.length > 0 ? (
              <ul className="list-group">
                {data.admissions.map((a, index) => (
                  <li key={index} className="list-group-item">
                    <strong>{a.department}</strong> — {new Date(a.preferredDate).toLocaleDateString()} @ {a.preferredTime}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No admissions found.</p>
            )}
          </div>

          {/* Notifications */}
          <div className="card">
            <h3 className="card-title">Notifications</h3>
            {data.notifications.length > 0 ? (
              <ul className="list-group">
                {data.notifications.map((n, index) => (
                  <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                    <span>{n.text}</span>
                    <small className="text-muted">{n.time}</small>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No new notifications.</p>
            )}
          </div>

          {/* Queue Position */}
          <div className="card text-center">
            <h3 className="card-title">Queue Position</h3>
            <p className="display-6 fw-bold text-primary">{data.queuePosition}</p>
            <p className="text-muted">Your current position in the waiting queue</p>
          </div>

          {/* Bed Assignment */}
          <div className="card">
            <h3 className="card-title">Bed Assignment</h3>
            <div><strong>Ward:</strong> General Ward</div>
            <div><strong>Room:</strong> 203</div>
            <div><strong>Bed No:</strong> B-7</div>
            <div><strong>Physician:</strong> Dr. Priya Desai</div>
            <button className="btn btn-outline-primary mt-3 w-100">
              <i className="bi bi-map me-2"></i>View Ward Map
            </button>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h3 className="card-title">Quick Actions</h3>
            <div className="d-flex flex-wrap gap-2">
              <Link to="/patient/bookappointments" className="btn btn-primary flex-fill">Book Appointment</Link>
              <Link to="/patient/admission/list" className="btn btn-outline-primary flex-fill">Medical Records</Link>
              <button className="btn btn-outline-primary flex-fill">Contact Support</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
