const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

let users = [
  { id: 1, name: 'Maria', email: 'maria@gmail.com', age: 28, salary: 27000 },
  { id: 2, name: 'Carlos', email: 'carlos@yahoo.com', age: 32, salary: 42000 },
  { id: 3, name: 'Angela', email: 'angela@outlook.com', age: 26, salary: 39000 },
  { id: 4, name: 'David', email: 'david@gmail.com', age: 45, salary: 80000 },
  { id: 5, name: 'Sophia', email: 'sophia@yahoo.com', age: 38, salary: 60000 },
  { id: 6, name: 'Miguel', email: 'miguel@msn.com', age: 29, salary: 35000 },
];

const pagesPath = path.join(__dirname, 'pages');

app.get('/', (req, res) => {
  res.sendFile(path.join(pagesPath, 'createUsers.html'));
});

app.get('/api/users', (req, res) => {
  res.json(users);
});

app.get('/api/users/add', (req, res) => {
  res.sendFile(path.join(pagesPath, 'addUsers.html'));
});

app.get('/api/users/update', (req, res) => {
  res.sendFile(path.join(pagesPath, 'updateUsers.html'));
});

app.get('/api/users/delete', (req, res) => {
  res.sendFile(path.join(pagesPath, 'deleteUsers.html'));
});

app.get('/api/users/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const user = users.find((u) => u.id === id);
  if (!user) return res.status(404).send('User not found.');
  res.json(user);
});

app.post('/api/users', (req, res) => {
  const { name, email, age, salary } = req.body;
  const newUser = {
    id: users.length ? users[users.length - 1].id + 1 : 1,
    name,
    email,
    age: parseInt(age, 10),
    salary: parseInt(salary, 10),
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

app.post('/api/users/update', (req, res) => {
  const id = parseInt(req.body.id, 10);
  const user = users.find((u) => u.id === id);
  if (!user) return res.status(404).send('User not found.');

  user.name = req.body.name || user.name;
  user.email = req.body.email || user.email;
  user.age = req.body.age ? parseInt(req.body.age, 10) : user.age;
  user.salary = req.body.salary ? parseInt(req.body.salary, 10) : user.salary;

  res.json(user);
});

app.get('/api/delete', (req, res) => {
  const id = parseInt(req.query.id, 10);

  if (!id) return res.status(400).send('User ID is required.');

  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return res.status(404).send('User not found.');

  const [deletedUser] = users.splice(index, 1);
  res.json(deletedUser);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
