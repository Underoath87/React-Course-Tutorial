import { useState } from 'react';

// ── Initial Data (used as initial state) ─────────────────────
const initialStudents = [
  { id: 1, name: 'Maria Santos', grade: 92, subject: 'Math' },
  { id: 2, name: 'James Reyes', grade: 78, subject: 'Science' },
  { id: 3, name: 'Anna Cruz', grade: 88, subject: 'English' },
];

export default function App() {
  const [students, setStudents] = useState(initialStudents);
  const [selectedStudent, setSelectedStudent] = useState(null);

  //  DERIVED STATE — computed from students, not stored separately
  const totalStudents = students.length;

  const topStudents = students.reduce(
    (top, s) => (s.grade > (top?.grade ?? 0) ? s : top),
    null,
  );

  const averageStudents =
    students.length === 0
      ? 0
      : Math.round(
          students.reduce((sum, s) => sum + s.grade, 0) / students.length,
        );

  //   Function
  function handleAddStudent(newStudent) {
    setStudents((prev) => [...prev, newStudent]);
  }

  function handleDelete(id) {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    // setSelectedStudent((cur) => (cur?.id === id ? null : cur));
  }

  function handleSelect(student) {
    // toggle select and deselect
    setSelectedStudent((cur) => (cur?.id === student.id ? null : student));
  }

  return (
    <div className="app">
      <h1 className="title">Student Grade Tracker</h1>
      <Summary
        total={totalStudents}
        topStudent={topStudents}
        average={averageStudents}
      />

      <AddStudentForm onAdd={handleAddStudent} />

      <StudentList
        students={students}
        onDelete={handleDelete}
        selectedStudent={selectedStudent}
        onSelect={handleSelect}
      />

      {selectedStudent && <StudentDetail student={selectedStudent} />}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SUMMARY — receives derived state as props, displays it
// ─────────────────────────────────────────────────────────────
function Summary({ total, average, topStudent }) {
  return (
    <div className="summary">
      <div className="statBox">
        <span className="statNumber">{total}</span>
        <span className="statLabel">Total Students</span>
      </div>
      <div className="statBox">
        <span className="statNumber">{average}</span>
        <span className="statLabel">Class Average</span>
      </div>
      <div className="statBox">
        <span className="statNumber">
          {' '}
          {topStudent ? topStudent.name.split(' ')[0] : '—'}
        </span>
        <span className="statLabel">Top Students</span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// ADD STUDENT FORM — LOCAL STATE for form inputs
// onAdd is drilled from App → here (props drilling)
// ─────────────────────────────────────────────────────────────
function AddStudentForm({ onAdd }) {
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('');
  const [subject, setSubject] = useState('');
  const [showForm, setShowForm] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    if (!name || !grade) return;

    const newStudent = {
      id: Date.now(),
      name,
      grade: Number(grade),
      subject,
    };

    onAdd(newStudent);

    // reset local state
    setName('');
    setGrade('');
    setSubject('');
  }

  return (
    <div className="formSection">
      <button className="toggleBtn" onClick={() => setShowForm((v) => !v)}>
        {showForm ? 'x Cancel' : '+ Add Student'}
      </button>

      {showForm && (
        <form className="form" onSubmit={handleSubmit}>
          <div className="formRow">
            <div className="formGroup">
              <label className="label">Name</label>
              <input
                type="text"
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="formGroup">
              <label className="label">Grade %</label>
              <input
                type="number"
                className="input"
                value={grade}
                onChange={(e) => setGrade(Number(e.target.value))}
              />
            </div>
            <div className="formGroup">
              <label className="label">Name</label>
              <select
                className="input"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                <option>Math</option>
                <option>Science</option>
                <option>English</option>
                <option>History</option>
              </select>
            </div>
          </div>
          <button className="submitBtn">+Add Student</button>
        </form>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// STUDENT LIST — receives props, renders StudentCard for each
// ─────────────────────────────────────────────────────────────
function StudentList({ students, onDelete, selectedStudent, onSelect }) {
  if (students.length === 0) {
    return <p className="empty">No students yet. Add one above</p>;
  }

  return (
    <ul className="list">
      {students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
          onDelete={onDelete}
          isSelected={selectedStudent?.id === student.id}
          onSelect={onSelect}
        />
      ))}
    </ul>
  );
}

// ─────────────────────────────────────────────────────────────
// STUDENT CARD — receives props from StudentList (props drilling)
// ─────────────────────────────────────────────────────────────
function StudentCard({ student, onDelete, isSelected, onSelect }) {
  const gradeLabel =
    student.grade >= 90
      ? 'A'
      : student.grade >= 80
        ? 'B'
        : student.grade >= 70
          ? 'C'
          : 'D';

  const gradeColor =
    student.grade >= 90
      ? '#16a34a'
      : student.grade >= 80
        ? '#2563eb'
        : student.grade >= 70
          ? '#d97706'
          : '#dc2626';

  return (
    <li
      className="card"
      style={{
        borderColor: isSelected ? '#6366f1' : '#e2e8f0',
        background: isSelected ? '#eff6ff' : '#fff',
      }}
    >
      <div className="cardLeft" onClick={() => onSelect(student)}>
        <div className="gradeCircle" style={{ background: gradeColor }}>
          {gradeLabel}
        </div>
        <div>
          <p className="studentName">{student.name}</p>
          <p className="studentSub">
            {student.subject} - {student.grade}%
          </p>
        </div>
      </div>
      <button className="deleteBtn" onClick={() => onDelete(student.id)}>
        ❌
      </button>
    </li>
  );
}

function StudentDetail({ student }) {
  const isPassing = student.grade >= 75;
  return (
    <div className="detail">
      <h3 className="detailName">{student.name}</h3>
      <p className="detailInfo">
        📖 Subject: <strong>{student.subject}</strong>
      </p>
      <p className="detailInfo">
        📊 Grade: <strong>{student.grade}%</strong>
      </p>
      <p
        className="detailStatus"
        style={{ color: isPassing ? '#16a34a' : '#dc2626' }}
      >
        {isPassing ? '✅ Passing' : '💥Needs Improvement'}
      </p>
    </div>
  );
}
