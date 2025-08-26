// src/components/EmployeeForm.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';

function EmployeeForm({ onAdd, editData, setEditData }) {
  const [form, setForm] = useState({
    fullName: '', designation: '', dob: '', joiningDate: '',
    ugQualification: '', pgQualification: '', department: '', gender: '',
    prevExpYears: '', prevExpMonths: '', prevExpDays: '', photo: null
  });

  useEffect(() => {
    if (editData) {
      setForm({ ...editData, photo: null }); // Don't reuse photo value
    }
  }, [editData]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({ ...form, [name]: files ? files[0] : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    Object.entries(form).forEach(([key, val]) => {
      if (val !== null) formData.append(key, val);
    });

    try {
      if (editData && editData._id) {
        await axios.put(`http://localhost:5000/api/employees/${editData._id}`, form);
        alert('Employee updated successfully');
      } else {
        await axios.post('http://localhost:5000/api/employees/create', formData);
        alert('Employee added successfully');
      }

      setForm({
        fullName: '', designation: '', dob: '', joiningDate: '',
        ugQualification: '', pgQualification: '', department: '', gender: '',
        prevExpYears: '', prevExpMonths: '', prevExpDays: '', photo: null
      });
      setEditData(null);
      onAdd();
    } catch (err) {
      console.error('Error submitting form:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      {['fullName', 'designation', 'ugQualification', 'pgQualification', 'department', 'gender']
        .map((field) => (
          <input key={field} name={field} placeholder={field} value={form[field]} onChange={handleChange} required />
        ))}
      <input type="date" name="dob" value={form.dob?.substring(0, 10)} onChange={handleChange} required />
      <input type="date" name="joiningDate" value={form.joiningDate?.substring(0, 10)} onChange={handleChange} required />
      <input type="number" name="prevExpYears" placeholder="Prev Exp (Years)" value={form.prevExpYears} onChange={handleChange} />
      <input type="number" name="prevExpMonths" placeholder="Prev Exp (Months)" value={form.prevExpMonths} onChange={handleChange} />
      <input type="number" name="prevExpDays" placeholder="Prev Exp (Days)" value={form.prevExpDays} onChange={handleChange} />
      <input type="file" name="photo" onChange={handleChange} accept="image/*" />
      <button type="submit">{editData ? 'Update Employee' : 'Add Employee'}</button>
    </form>
  );
}

export default EmployeeForm;
