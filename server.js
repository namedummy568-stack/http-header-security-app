const express = require('express');
const app = express();
const port = 3000;

app.use((req, res, next) => {
  res.setHeader('X-Powered-By', 'Express'); // As requested
  // Missing Content-Security-Policy header
  next();
});

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`);
});