const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware para mabasa ang POST data
app.use(express.urlencoded({ extended: true }));

// Serve static files (HTML, CSS)
app.use(express.static(path.join(__dirname, 'public')));

// Handle POST request
app.post('/process_post', (req, res) => {
  const { first_name, last_name, email, gender, interests, comments } =
    req.body;

  res.send(`
    <h2>Form Submitted Successfully!</h2>
    <p><strong>First Name:</strong> ${first_name}</p>
    <p><strong>Last Name:</strong> ${last_name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Gender:</strong> ${gender}</p>
    <p><strong>Interests:</strong> ${
      Array.isArray(interests) ? interests.join(', ') : interests
    }</p>
    <p><strong>Comments:</strong> ${comments}</p>
    <br>
    <a href="/">Go Back</a>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
