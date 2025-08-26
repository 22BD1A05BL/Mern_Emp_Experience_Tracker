// src/components/EmployeeDetails.js
import React from 'react';

function EmployeeDetails({ emp, onDelete, onEdit }) {
  return (
    <tr>
      <td>{emp.fullName}</td>
      <td>{emp.designation}</td>
      <td>{emp.department}</td>
      <td>{new Date(emp.joiningDate).toLocaleDateString()}</td>
      <td>{emp.totalExperience?.years ?? 0}y {emp.totalExperience?.months ?? 0}m {emp.totalExperience?.days ?? 0}d</td>
      <td>
        {emp.photo ? <img src={`http://localhost:5000/uploads/${emp.photo}`} alt="Profile" width="50" /> : 'N/A'}
      </td>
      <td>
        <button onClick={() => onEdit(emp)}>Edit</button>
        <button onClick={() => onDelete(emp._id)}>Delete</button>
      </td>
    </tr>
  );
}

export default EmployeeDetails;
