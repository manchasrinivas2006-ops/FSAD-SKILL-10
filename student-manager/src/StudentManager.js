import React, { useState } from 'react';
import './StudentManager.css';

const initialStudents = [
  { id: 1, name: 'Aarav Sharma', course: 'Computer Science' },
  { id: 2, name: 'Priya Patel', course: 'Data Science' },
  { id: 3, name: 'Rohit Verma', course: 'Full Stack Development' },
  { id: 4, name: 'Sneha Reddy', course: 'Artificial Intelligence' },
  { id: 5, name: 'Karan Mehta', course: 'Cybersecurity' },
];

const emptyStudent = { id: '', name: '', course: '' };

function StudentManager() {
  const [students, setStudents] = useState(initialStudents);
  const [newStudent, setNewStudent] = useState(emptyStudent);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewStudent((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleAdd = () => {
    const { id, name, course } = newStudent;

    if (!id || !name || !course) {
      setError('All fields are required.');
      return;
    }

    const idNum = parseInt(id);
    if (isNaN(idNum) || idNum <= 0) {
      setError('ID must be a positive number.');
      return;
    }

    if (students.find((s) => s.id === idNum)) {
      setError('A student with this ID already exists.');
      return;
    }

    setStudents((prev) => [...prev, { id: idNum, name, course }]);
    setNewStudent(emptyStudent);
    setError('');
  };

  const handleDelete = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="container">
      <header className="header">
        <h1 className="title">Student Manager</h1>
        <p className="subtitle">Academic Portal — Manage Enrollments</p>
      </header>

      <section className="form-section">
        <h2 className="section-title">Add New Student</h2>
        <div className="form-grid">
          <div className="input-group">
            <label htmlFor="id">Student ID</label>
            <input
              id="id"
              type="number"
              name="id"
              placeholder="e.g. 101"
              value={newStudent.id}
              onChange={handleChange}
            />
          </div>
          <div className="input-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="e.g. Arjun Kumar"
              value={newStudent.name}
              onChange={handleChange}
            />
          </div>
          <div className="input-group">
            <label htmlFor="course">Course</label>
            <input
              id="course"
              type="text"
              name="course"
              placeholder="e.g. Web Development"
              value={newStudent.course}
              onChange={handleChange}
            />
          </div>
        </div>
        {error && <p className="error-msg">⚠ {error}</p>}
        <button className="btn-add" onClick={handleAdd}>
          + Add Student
        </button>
      </section>

      <section className="list-section">
        <h2 className="section-title">
          Enrolled Students{' '}
          <span className="count-badge">{students.length}</span>
        </h2>

        {students.length === 0 ? (
          <div className="empty-state">
            <p>No students available</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="student-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Course</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td className="id-cell">#{student.id}</td>
                    <td className="name-cell">{student.name}</td>
                    <td>
                      <span className="course-tag">{student.course}</span>
                    </td>
                    <td>
                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(student.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default StudentManager;
