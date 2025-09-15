const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');
const multer = require('multer');

const app = express();
const PORT = 3000;

const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
  console.log('Created uploads folder.');
}

app.use(bodyParser.urlencoded({ extended: false }));
app.use('/uploads', express.static(uploadDir));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/basic-get', (req, res) => {
  res.send(`
    <h1>Basic GET Request</h1>
    <p>This is my example of a basic GET request. It shows how a browser can ask the server for information without changing anything on the server.</p>
    <br>
    <footer><strong>Adrian Anunciacion | WD303</strong></footer>
  `);
});

app.get('/process_get', (req, res) => {
  const response = {
    first_name: req.query.first_name,
    last_name: req.query.last_name,
    footer: 'Adrian Anunciacion | WD303',
  };
  res.send(response);
});

app.post('/process_post', (req, res) => {
  const response = {
    first_name: req.body.first_name,
    last_name: req.body.last_name,
    footer: 'Adrian Anunciacion | WD303',
  };
  res.send(response);
});

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed!'), false);
  }
};

const upload = multer({ storage, fileFilter });

app.post('/upload_image', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.send('Please upload a valid image file.');
  }
  res.send(`
    <h1>Image Uploaded Successfully!</h1>
    <p>File name: ${req.file.filename}</p>
    <p>Preview: <img src="/uploads/${req.file.filename}" width="300" /></p>
    <footer><strong>Adrian Anunciacion | WD303</strong></footer>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
