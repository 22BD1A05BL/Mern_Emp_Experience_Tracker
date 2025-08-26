// src/components/EmployeeList.js
import React from 'react';
import EmployeeDetails from './EmployeeDetails';

function EmployeeList({ employees, onDelete, onEdit }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Designation</th>
          <th>Department</th>
          <th>Joining Date</th>
          <th>Experience</th>
          <th>Photo</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {employees.length === 0 ? (
          <tr><td colSpan="7">No employees found</td></tr>
        ) : (
          employees.map((emp) => (
            <EmployeeDetails
              key={emp._id}
              emp={emp}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))
        )}
      </tbody>
    </table>
  );
}

export default EmployeeList;
