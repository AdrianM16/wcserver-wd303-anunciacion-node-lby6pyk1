var express = require('express');
var app = express();

app.get('/', function (req, res) {
  console.log('Get for Homepage by Anunciacion, Adrian M.');
  res.send(
    'You have successfully accessed the homepage. - Anunciacion, Adrian M.'
  );
});

app.post('/', function (req, res) {
  console.log('Post for Homepage by Anunciacion, Adrian M.');
  res.send(
    'Your POST request has been received on the homepage. - Anunciacion, Adrian M.'
  );
});

app.get('/list_user', function (req, res) {
  console.log('Get for List User by Anunciacion, Adrian M.');
  res.send('This page displays the list of users. - Anunciacion, Adrian M.');
});

app.get('/ab*cd', function (req, res) {
  console.log('Get for /ab*cd by Anunciacion, Adrian M.');
  res.send(
    'You’ve reached a dynamic route using pattern matching. - Anunciacion, Adrian M.'
  );
});

var server = app.listen(4000, function () {
  console.log('Server is listening, Anunciacion, Adrian M.');
});
