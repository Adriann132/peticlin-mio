const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Endpoint para multiplicar dos números
app.get('/api/multiplicar', (req, res) => {
    const a = parseFloat(req.query.a);
    const b = parseFloat(req.query.b);

    if (isNaN(a) || isNaN(b)) {
        return res.status(400).json({ error: 'Por favor, proporciona dos números válidos en los parámetros a y b.' });
    }

    const resultado = a * b;
    res.json({ a, b, resultado });
});

// Ruta base
app.get('/', (req, res) => {
    res.send('API de Peticlín funcionando. Usa /api/multiplicar?a=5&b=10');
});

if (require.main === module) {
    app.listen(port, () => {
        console.log(`Servidor escuchando en http://localhost:${port}`);
    });
}

module.exports = app; // Exportamos para los tests
