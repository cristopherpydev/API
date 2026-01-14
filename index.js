const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors()); //permite acceso desde cualquier dominio, esencial en la práctica

const questions = [
  { id: 1, question: '¿Pregunta 1?' },
  { id: 2, question: '¿Pregunta 2?' }
];

app.get('/api/questions', (req, res) => {
  res.json(questions);
});

app.listen(PORT, () => {
  console.log(`El servidor corre en el puerto ${PORT}`);
});
