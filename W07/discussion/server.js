var express = require('express');
var app = express();

app.get('/', function (request, response) {
  response.send(
    'Welcome to the homepage! App created by Anunciacion, Adrian M.'
  );
});

app.get('/sec', function (request, response) {
  response.send(
    'You are now viewing the second page. - Anunciacion, Adrian M.'
  );
});

app.listen(3000, function () {
  console.log('Server running now for Anunciacion, Adrian M.');
});
