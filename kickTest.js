const express = require('express');
const app = express();
app.use(express.json());

let kickQueue = [];

app.post('/kick', (req, res) => {
  const { username, reason, auth } = req.body;
  if (auth !== 'supersecretkey123') return res.sendStatus(403);
  if (!username) return res.status(400).send('Missing username');
  kickQueue.push({ username, reason });
  console.log(`Kick queued for ${username}`);
  res.sendStatus(200);
});

app.get('/get-kicks', (req, res) => {
  res.json(kickQueue);
  kickQueue = [];
});

app.listen(3000, () => console.log('Bridge active'));
