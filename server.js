const express = require('express');
const axios = require('axios');
const port = Number(process.env.PORT || 3001);
const host = process.env.HOST || '127.0.0.1';

const app = express();

app.get('/api/news/list/:page', async function (req, res) {
  const { data } = await axios(`http://m.ncu.edu.tw/api/zh/news/list/${req.params.page}`);
  res.json(data);
});

app.use(express.static('.'));

app.listen(port, host, (err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log(`Server is listening at http://localhost:${port}`);
});
