import React, { useEffect, useState } from "react";

const PatientRecords = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch all patient admission records
  useEffect(() => {
    const fetchRecords = async () => {
      try {
        const res = await fetch("/api/patient/admission/list"); // adjust API route as needed
        const data = await res.json();
        setRecords(data);
      } catch (err) {
        console.error("Error fetching records:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchRecords();
  }, []);

  // 🔹 Delete a record
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    try {
      const res = await fetch(`/api/patient/admission/${id}/delete`, {
        method: "DELETE",
      });
      if (res.ok) {
        setRecords((prev) => prev.filter((r) => r._id !== id));
      } else {
        alert("Failed to delete record.");
      }
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  return (
    <div className="d-flex">
      <Sidebar />

      <main className="main-content flex-grow-1">
        <TopBar title="🩺 Medical Records Overview" />

        <section className="appointments-section">
          <h2 className="text-primary fw-semibold">My Medical Records</h2>
          <p className="text-muted mb-3">
            Review your hospital admissions and related documents below.
          </p>

          <div className="table-responsive">
            {loading ? (
              <p className="text-center py-4">Loading records...</p>
            ) : records.length === 0 ? (
              <p className="text-center text-muted py-4">No records found.</p>
            ) : (
              <table className="table table-hover align-middle text-center">
                <thead className="bg-primary text-white">
                  <tr>
                    <th>Full Name</th>
                    <th>Department</th>
                    <th>Doctor</th>
                    <th>Date</th>
                    <th>Emergency</th>
                    <th>Reason</th>
                    <th>Documents</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {records.map((ad) => (
                    <tr key={ad._id}>
                      <td>{ad.fullName}</td>
                      <td>{ad.department}</td>
                      <td>{ad.preferredDoctor}</td>
                      <td>
                        {ad.preferredDate
                          ? new Date(ad.preferredDate).toDateString()
                          : ""}
                      </td>
                      <td>{ad.emergencyCase ? "Yes" : "No"}</td>
                      <td>{ad.emergencyReason || "-"}</td>
                      <td>
                        {ad.documents && ad.documents.length > 0 ? (
                          ad.documents.map((doc, i) => (
                            <div key={i}>
                              <a
                                href={doc}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary fw-semibold text-decoration-none"
                              >
                                View <i className="bi bi-box-arrow-up-right"></i>
                              </a>
                            </div>
                          ))
                        ) : (
                          <span className="text-muted">No documents</span>
                        )}
                      </td>
                      <td>
                        <button
                          onClick={() => handleDelete(ad._id)}
                          className="btn btn-danger btn-sm"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default PatientRecords;
