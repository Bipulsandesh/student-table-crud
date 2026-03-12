import React, { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";

function App() {

  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  const API = "http://localhost:8080/api/students";

  const fetchStudents = () => {
    fetch(API)
      .then(res => res.json())
      .then(data => {
        setStudents(data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const addStudent = (student) => {

    fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(student)
    })
      .then(() => fetchStudents());
  };

  const updateStudent = (student) => {

    fetch(`${API}/${student.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(student)
    })
      .then(() => {
        fetchStudents();
        setEditStudent(null);
      });
  };

  const deleteStudent = (id) => {

    fetch(`${API}/${id}`, {
      method: "DELETE"
    })
      .then(() => fetchStudents());
  };

  return (
    <div style={{ padding: "30px" }}>

      <h2>Students Table</h2>

      <StudentForm
        addStudent={addStudent}
        updateStudent={updateStudent}
        editStudent={editStudent}
      />

      {loading ? (
        <p>Loading students...</p>
      ) : (
        <StudentTable
          students={students}
          deleteStudent={deleteStudent}
          setEditStudent={setEditStudent}
        />
      )}

    </div>
  );
}

export default App;