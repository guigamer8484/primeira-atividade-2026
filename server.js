import express from 'express';

const app = express();
const PORT = 3333;

// Middleware para parsear JSON
app.use(express.json());

// Rota GET para "/"
app.get('/', (req, res) => {
  res.json({
    message: "Verdade!"
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
