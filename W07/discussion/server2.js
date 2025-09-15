var express = require('express');
var app = express();

app.get('/', function (req, res) {
  res.send(
    'Great job! Your second Express app is up and running. - Anunciacion, Adrian M.'
  );
});

var server = app.listen(2001, function () {
  var host = server.address().address;
  var port = server.address().port;

  console.log(
    'Your app is live and listening at http://%s:%s - Created by Anunciacion, Adrian M.',
    host,
    port
  );
});
