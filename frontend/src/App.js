// src/App.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import './styles.css';

function App() {
  const [employees, setEmployees] = useState([]);
  const [editData, setEditData] = useState(null); // For editing

  const fetchEmployees = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/employees');
      setEmployees(res.data);
    } catch (err) {
      console.error('Error fetching employees:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/employees/${id}`);
      fetchEmployees();
    } catch (err) {
      console.error('Error deleting employee:', err);
    }
  };

  const handleEdit = (emp) => {
    setEditData(emp); // Send data to form
    window.scrollTo(0, 0); // Scroll up for form visibility
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div className="container">
      <h2>Employee Experience Tracker</h2>
      <EmployeeForm onAdd={fetchEmployees} editData={editData} setEditData={setEditData} />
      <h3>All Employees</h3>
      <EmployeeList employees={employees} onDelete={handleDelete} onEdit={handleEdit} />
    </div>
  );
}

export default App;
