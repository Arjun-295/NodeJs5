const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

let employees = [
  {
    id: 1,
    name: "Vishnu",
    age: 29,
    mobile: "912345678",
    city: "Chennai",
    department: "Development",
    salary: 50000,
  },
  {
    id: 2,
    name: "Rajesh",
    age: 30,
    mobile: "9412345678",
    city: "Bangalore",
    department: "HR",
    salary: 55000,
  },
  {
    id: 3,
    name: "Saravanan",
    age: 31,
    mobile: "9812345678",
    city: "Hyderabad",
    department: "Sales",
    salary: 60000,
  },
  {
    id: 4,
    name: "Ramesh",
    age: 32,
    mobile: "9781234561",
    city: "Mumbai",
    department: "Marketing",
    salary: 45000,
  },
  {
    id: 5,
    name: "John",
    age: 33,
    mobile: "9456781234",
    city: "Delhi",
    department: "Finance",
    salary: 70000,
  },
];

let nextId = 6;

// 1. GET ALL EMPLOYEES

app.get("/api/employees", (req, res) => {
  res.status(200).json(employees);
});

// 2. GET EMPLOYEE BY ID

app.get("/api/employees/:id", (req, res) => {
  const id = Number(req.params.id);

  const employee = employees.find((emp) => emp.id === id);

  res.status(200).json(employee || {});
});

// 3. ADD EMPLOYEE

app.post("/api/employees", (req, res) => {
  const employee = {
    id: nextId++,
    ...req.body,
  };

  employees.push(employee);

  res.status(200).json(employee);
});

// 4. UPDATE EMPLOYEE

app.put("/api/employees/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = employees.findIndex((emp) => emp.id === id);

  if (index !== -1) {
    employees[index] = {
      ...employees[index],
      ...req.body,
    };
  }

  res.status(200).json({
    message: "Employee Updated Successfully",
  });
});

// 5. DELETE EMPLOYEE

app.delete("/api/employees/:id", (req, res) => {
  const id = Number(req.params.id);

  employees = employees.filter((emp) => emp.id !== id);

  res.status(200).json({
    message: "Employee Deleted Successfully",
  });
});

// 6. GET COMPENSATION

app.get("/api/employees/compensation/:id", (req, res) => {
  const id = Number(req.params.id);

  const employee = employees.find((emp) => emp.id === id);

  if (!employee) {
    return res.status(200).json({});
  }

  res.status(200).json({
    department: employee.department,
    salary: employee.salary,
  });
});

const PORT = 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
