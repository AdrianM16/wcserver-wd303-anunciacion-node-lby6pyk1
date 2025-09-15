const express = require('express');
const app = express();
const bodyParser = require('body-parser');

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

const books = [
  { id: 1, title: 'Harry Potter and the Sorcerer\'s Stone' },
  { id: 2, title: 'Pride and Prejudice' },
  { id: 3, title: 'The Hobbit' },
  { id: 4, title: 'Moby Dick' }
];

app.get('/', (req, res) => {
  res.send('My New App!');
});

// GET all books
app.get('/api/books', (req, res) => {
  res.send(books);
});

// GET book by ID
app.get('/api/books/:id', (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).send('The book was not found.');
  res.send(book);
});

app.get('/create', (req, res) => {
  res.sendFile(__dirname + '/pages/create.html');
});

app.post('/api/books', (req, res) => {
  const book = {
    id: books.length + 1,
    title: req.body.title
  };
  books.push(book);
  res.send(book);
});

app.listen(3000, () => {
  console.log('Listening on port 3000');
});
