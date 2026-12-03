const express = require("express");

const app = express();
const PORTA = 3000;

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    mensagem: "API funcionando"
  });
});

app.listen(PORTA, () => {
  console.log(`API rodando em http://localhost:${PORTA}`);
});