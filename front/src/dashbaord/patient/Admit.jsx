import React, { useState, useEffect } from "react";

const AdmitPatientForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    dateOfBirth: "",
    gender: "",
    contactNumber: "",
    emailAddress: "",
    address: "",
    currentMedications: "",
    knownAllergies: "",
    pastConditions: "",
    department: "",
    preferredDoctor: "",
    preferredDate: "",
    preferredTime: "",
    emergencyCase: false,
    emergencyReason: "",
    documents: [],
  });

  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);

  // 🔹 Fetch doctor data
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await fetch("/api/doctors");
        const data = await res.json();
        setDoctors(data);
        setDepartments([...new Set(data.map((doc) => doc.department))]);
      } catch (error) {
        console.error("Error fetching doctors:", error);
      }
    };
    fetchDoctors();
  }, []);

  // 🔹 Update doctor list when department changes
  useEffect(() => {
    if (formData.department) {
      const filtered = doctors.filter(
        (doc) => doc.department === formData.department
      );
      setFilteredDoctors(filtered);
    } else {
      setFilteredDoctors([]);
    }
  }, [formData.department, doctors]);

  // 🔹 Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "checkbox") {
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else if (type === "file") {
      setFormData((prev) => ({ ...prev, documents: files }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // 🔹 Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = new FormData();
    for (let key in formData) {
      if (key === "documents") {
        for (let file of formData.documents) payload.append("documents", file);
      } else {
        payload.append(key, formData[key]);
      }
    }

    try {
      const res = await fetch("/patient/admission", {
        method: "POST",
        body: payload,
      });
      if (res.ok) {
        alert("Admission form submitted successfully!");
      } else {
        alert("Error submitting form.");
      }
    } catch (error) {
      console.error("Submit error:", error);
    }
  };

  return (
    <div className="d-flex">
      <Sidebar />
      <main className="main-content flex-grow-1">
        <TopBar title="Admit Patient Records" />

        <div className="form-container">
          <div className="form-header text-center mb-4">
            <h1 className="text-primary fw-bold">Patient Admission Form</h1>
            <p className="text-muted">
              Complete your admission details carefully and upload relevant
              documents.
            </p>
          </div>

          <form onSubmit={handleSubmit} encType="multipart/form-data">
            {/* 🔸 Personal Details */}
            <Section title="Personal Details">
              <div className="form-row">
                <Input label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} />
                <Input type="date" label="Date of Birth" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} />
                <Select label="Gender" name="gender" value={formData.gender} onChange={handleChange}>
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </Select>
              </div>
              <div className="form-row">
                <Input label="Contact Number" name="contactNumber" value={formData.contactNumber} onChange={handleChange} />
                <Input label="Email Address" name="emailAddress" value={formData.emailAddress} onChange={handleChange} />
                <Input label="Address" name="address" value={formData.address} onChange={handleChange} />
              </div>
            </Section>

            {/* 🔸 Medical History */}
            <Section title="Medical History">
              <Textarea label="Current Medications" name="currentMedications" value={formData.currentMedications} onChange={handleChange} />
              <Textarea label="Known Allergies" name="knownAllergies" value={formData.knownAllergies} onChange={handleChange} />
              <Textarea label="Past Medical Conditions" name="pastConditions" value={formData.pastConditions} onChange={handleChange} />
            </Section>

            {/* 🔸 Document Upload */}
            <Section title="Document Upload">
              <p className="text-muted mb-2">Upload ID proof, referral letter, or insurance documents.</p>
              <div className="file-upload-placeholder text-center p-4 border border-dashed rounded-3 bg-light">
                <button
                  type="button"
                  className="upload-btn btn btn-primary"
                  onClick={() => document.getElementById("documents").click()}
                >
                  <i className="bi bi-upload me-2"></i>Upload Document
                </button>
                <input
                  id="documents"
                  name="documents"
                  type="file"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png"
                  style={{ display: "none" }}
                  onChange={handleChange}
                />
                <p className="file-info mt-2 text-muted">Max 5MB per document.</p>
              </div>
            </Section>

            {/* 🔸 Appointment Details */}
            <Section title="Appointment Details">
              <div className="form-row">
                <Select label="Department" name="department" value={formData.department} onChange={handleChange}>
                  <option value="">Select department</option>
                  {departments.map((dept, i) => (
                    <option key={i} value={dept}>{dept}</option>
                  ))}
                </Select>
                <Select label="Preferred Doctor" name="preferredDoctor" value={formData.preferredDoctor} onChange={handleChange}>
                  <option value="">Select doctor</option>
                  {filteredDoctors.map((doc, i) => (
                    <option key={i} value={doc.name}>{doc.name}</option>
                  ))}
                </Select>
              </div>
              <div className="form-row">
                <Input type="date" label="Preferred Date" name="preferredDate" value={formData.preferredDate} onChange={handleChange} />
                <Input type="time" label="Preferred Time" name="preferredTime" value={formData.preferredTime} onChange={handleChange} />
              </div>
            </Section>

            {/* 🔸 Emergency Section */}
            <Section title="Emergency Status">
              <div className="checkbox-group d-flex align-items-center gap-2">
                <input
                  type="checkbox"
                  id="emergencyCase"
                  name="emergencyCase"
                  checked={formData.emergencyCase}
                  onChange={handleChange}
                />
                <label htmlFor="emergencyCase">Mark as Emergency Case</label>
              </div>
              {formData.emergencyCase && (
                <Input
                  label="What's the emergency?"
                  name="emergencyReason"
                  value={formData.emergencyReason}
                  onChange={handleChange}
                />
              )}
            </Section>

            {/* 🔸 Submit */}
            <Section title="Review & Submit">
              <p className="text-muted">Please review all details carefully before submitting.</p>
              <div className="form-actions text-end">
                <button type="reset" className="btn btn-secondary me-2">Cancel</button>
                <button type="submit" className="btn btn-primary">Submit Application</button>
              </div>
            </Section>
          </form>
        </div>
      </main>
    </div>
  );
};

export default AdmitPatientForm;
