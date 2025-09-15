var http = require('http');

var server = http.createServer(function (req, res) {
  if (req.url == '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });

    res.write(
      '<html><body><p>Home Page - Adrian Anunciacion, WD303</p></body></html>'
    );
    res.end();
  } else if (req.url == '/student') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.write(
      '<html><body><p>Student Page - Adrian Anunciacion, WD303</p></body></html>'
    );
    res.end();
  } else if (req.url == '/admin') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.write(
      '<html><body><p>Admin Page - Adrian Anunciacion, WD303</p></body></html>'
    );
    res.end();
  } else {
    res.end('Invalid Request! - Adrian Anunciacion, WD303');
  }
});

server.listen(5000);

console.log(
  'Node.js web server at port 5000 is running... - Adrian Anunciacion, WD303'
);
