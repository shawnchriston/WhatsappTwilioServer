const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: false }));


// Helper function to send TwiML response with greeting
const sendTwiml = (res) => {
  const twiml = `<?xml version="1.0" encoding="UTF-8"?>\n<Response>\n  <Message>\n    Hi 👋 Thanks for messaging us. How can I help you today?\n  </Message>\n</Response>`;
  res.type('text/xml');
  res.send(twiml);
};

// GET /test - Returns TwiML with a message
app.get('/test', (req, res) => {
  console.log('GET /test request received');
  console.log('Query params:', req.query);
  sendTwiml(res);
});

// POST /test - Returns TwiML with a message
app.post('/test', (req, res) => {
  console.log('POST /test request received');
  console.log('Body:', req.body);
  sendTwiml(res);
});
// POST /status_callback - Receives and logs Twilio status callbacks
app.post('/status_callback', (req, res) => {
  console.log('Status callback received:');
  console.log('Body:', req.body);
  res.sendStatus(200);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
