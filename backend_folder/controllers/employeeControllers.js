const Employee = require('../models/employee');
const { calculateExperienceAndAge } = require('../utils/calculateExperience');

const createEmployee = async (req, res) => {
  try {
    let data = req.body;

    if (req.file) {
      data.photo = req.file.filename;
    }

    // Parse experience fields as numbers
    data.prevExpYears = parseInt(data.prevExpYears || 0);
    data.prevExpMonths = parseInt(data.prevExpMonths || 0);
    data.prevExpDays = parseInt(data.prevExpDays || 0);

    // Calculate age & experience
    data = calculateExperienceAndAge(data);

    const newEmployee = new Employee(data);
    await newEmployee.save();

    res.status(201).json({
      message: 'Employee created successfully',
      employee: newEmployee
    });
  } catch (error) {
    console.error('Error creating employee:', error);
    res.status(500).json({ error: 'Server error while creating employee' });
  }
};

module.exports = { createEmployee };
