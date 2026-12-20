
const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

// Serve static files
app.use('/public', express.static(process.cwd() + '/public'));

// Home route
app.get('/', (req, res) => {
  res.sendFile(process.cwd() + '/views/index.html');
});

// Timestamp API route
app.get(/^\/api(?:\/([^/]+))?\/?$/, (req, res) => {
  const dateParam = req.params[0];

  let date;

  if (!dateParam) {
    date = new Date();
  } else if (/^-?\d+$/.test(dateParam)) {
    date = new Date(Number(dateParam));
  } else {
    date = new Date(dateParam);
  }

  if (isNaN(date.getTime())) {
    return res.json({ error: "Invalid Date" });
  }

  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
