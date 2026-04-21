import express from 'express';

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Welcome to the Batcave! I am Batman.');
});

app.get('/batman', (req, res) => {
  res.send('Justice never sleeps.');
});

app.listen(port, () => {
  console.log(`Batman server running on http://localhost:${port}`);
});