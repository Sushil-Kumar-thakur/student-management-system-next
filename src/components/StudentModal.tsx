"use client";

import { useState, FormEvent } from "react";
import { Student, StudentFormData } from "@/types";

interface Props {
  student?: Student | null;
  isAdmin?: boolean;
  onClose: () => void;
  onSave: (data: StudentFormData) => Promise<void>;
}

const emptyForm: StudentFormData = {
  studentId: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  gender: "male",
  course: "",
  department: "",
  enrollmentDate: new Date().toISOString().split("T")[0],
  status: "active",
  address: "",
};

const toDateInput = (date: string) => (date ? new Date(date).toISOString().split("T")[0] : "");

export default function StudentModal({ student, isAdmin = false, onClose, onSave }: Props) {
  const [form, setForm] = useState<StudentFormData>(
    student
      ? {
          studentId: student.studentId,
          firstName: student.firstName,
          lastName: student.lastName,
          email: student.email,
          phone: student.phone,
          dateOfBirth: toDateInput(student.dateOfBirth),
          gender: student.gender,
          course: student.course,
          department: student.department,
          enrollmentDate: toDateInput(student.enrollmentDate),
          status: student.status,
          address: student.address || "",
        }
      : emptyForm
  );
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      await onSave(form);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save student");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{student ? "Edit Student" : "Add New Student"}</h3>
          <button className="btn btn-ghost" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {error && <div className="error-msg">{error}</div>}
            <div className="form-row">
              <div className="form-group">
                <label>Student ID</label>
                <input name="studentId" value={form.studentId} onChange={handleChange} required disabled={!!student} />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select name="status" value={form.status} onChange={handleChange}>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  {isAdmin && <option value="graduated">Graduated</option>}
                </select>
                {!isAdmin && (
                  <small style={{ color: "var(--gray-500)", fontSize: "0.75rem" }}>
                    Only admins can mark students as graduated
                  </small>
                )}
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <input name="firstName" value={form.firstName} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input name="lastName" value={form.lastName} onChange={handleChange} required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Email</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input name="phone" value={form.phone} onChange={handleChange} required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Date of Birth</label>
                <input name="dateOfBirth" type="date" value={form.dateOfBirth} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Gender</label>
                <select name="gender" value={form.gender} onChange={handleChange}>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Course</label>
                <input name="course" value={form.course} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Department</label>
                <input name="department" value={form.department} onChange={handleChange} required />
              </div>
            </div>
            <div className="form-group">
              <label>Enrollment Date</label>
              <input name="enrollmentDate" type="date" value={form.enrollmentDate} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Address</label>
              <textarea name="address" value={form.address} onChange={handleChange} rows={2} />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Saving..." : student ? "Update" : "Add Student"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
