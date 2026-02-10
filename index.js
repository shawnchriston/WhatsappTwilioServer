const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: false }));


// Twilio REST API client
const accountSid = process.env.TWILIO_ACCOUNT_SID || 'YOUR_ACCOUNT_SID';
const authToken = process.env.TWILIO_AUTH_TOKEN || 'YOUR_AUTH_TOKEN';
const client = require('twilio')(accountSid, authToken);

// Helper function to send WhatsApp message with contentSid
const sendContentMessage = (to, res) => {
  client.messages
    .create({
      from: 'whatsapp:+14155238886', // Replace with your Twilio WhatsApp number
      to: to,
      contentSid: 'HX20fba5c76b09f2720f62177fc030ce43'
    })
    .then(message => {
      console.log('Sent content message:', message.sid);
      res.status(200).send('Message sent');
    })
    .catch(error => {
      console.error('Error sending content message:', error);
      res.status(500).send('Failed to send message');
    });
};

// GET /test - Send WhatsApp message with contentSid
app.get('/test', (req, res) => {
  console.log('GET /test request received');
  console.log('Query params:', req.query);
  const to = req.query.to;
  if (!to) {
    return res.status(400).send('Missing "to" query parameter');
  }
  sendContentMessage(to, res);
});

// POST /test - Send WhatsApp message with contentSid
app.post('/test', (req, res) => {
  console.log('POST /test request received');
  console.log('Body:', req.body);
  const to = req.body.to;
  if (!to) {
    return res.status(400).send('Missing "to" in body');
  }
  sendContentMessage(to, res);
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
