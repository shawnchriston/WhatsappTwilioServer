const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: false }));

// Helper function to send TwiML response
const sendTwiml = (res) => {
  const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Message>hi</Message>
</Response>`;

  res.type('text/xml');
  res.send(twiml);
};

// GET /test - Returns TwiML with a message
app.get('/test', (req, res) => {
  sendTwiml(res);
});

// POST /test - Returns TwiML with a message
app.post('/test', (req, res) => {
  sendTwiml(res);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
