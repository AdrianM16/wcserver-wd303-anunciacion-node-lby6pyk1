const express = require('express');
const app = express();
const PORT = 3000;

const home = require('./modules/home');
const about = require('./modules/about');
const contact = require('./modules/contact');
const name = 'John Smith';

app.get('/', (req, res) => res.send(home(name)));
app.get('/about', (req, res) => res.send(about(name)));
app.get('/contact', (req, res) => res.send(contact(name)));
app.get('/gallery', (req, res) => {
  res.send(`<h1>Gallery Page</h1>
<p>Welcome to the Gallery!</p>
<footer><small>Adrian Anunciacion | July 2025 | Section XYZ</small></footer>`);
});

// 404 handler
app.use((req, res) => {
  res.status(404).send(`<h1>404 Page Not Found</h1>
<p>The route you're looking for doesn't exist.</p>
<footer><small>Adrian Anunciacion | July 2025 | Section XYZ</small></footer>`);
});

app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
