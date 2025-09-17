const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Departments
const departments = ["CS", "IT", "AIDS", "EC"];

// Generate 75 users
let users = [];
for (let i = 1; i <= 75; i++) {
  let user = {
    id: i,
    name: "User" + i
  };

  // पहले 50 users को department assign करें
  if (i <= 50) {
    // चार department में random assign
    user.department = departments[i % 4]; 
  }

  users.push(user);
}

let nextId = 76;

// GET all users
app.get('/users', (req, res) => {
  res.json(users);
});

// POST create user
app.post('/users', (req, res) => {
  const newUser = { 
    id: nextId++, 
    name: req.body.name, 
    department: req.body.department || null 
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

app.listen(3000, () => {
  console.log("API running on http://localhost:3000");
});
