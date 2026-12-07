const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Backend is running!');
});

app.post('/api/contact', (req, res) => {
  console.log('New contact message:', req.body);
  res.json({ success: true, message: 'Message received!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('Backend running on port ' + PORT);
});