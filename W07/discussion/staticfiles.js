var express = require('express');
var app = express();

app.use(express.static('pages'));

app.get('/', function (req, res) {
  res.send('Welcome to the static files page. - Anunciacion, Adrian M.');
});

var server = app.listen(8081, function () {
  console.log(
    'Server is now listening for static files. - Anunciacion, Adrian M.'
  );
});
