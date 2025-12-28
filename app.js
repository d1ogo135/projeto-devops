const express = require('express');
const app = express();
const port = 3000;  // Usamos 3000 aqui, Docker vai mapear para 80

app.get('/', (req, res) => {
  res.send('<h1>olá mundo teste 3333</h1>');
});

app.listen(port, () => {
  console.log(`App rodando na porta ${port}`);
});