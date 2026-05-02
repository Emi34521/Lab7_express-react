const express = require('express');
const app = express();
const PORT = 8082;
//librerías de Node.js para manejar archivos y rutas
const fs = require('fs').promises; 
const path = require('path');

app.get('/', (req, res) => {
    res.send('Servidor activo!');
}
);
app.get('/info', (req, res) => {
    const datos = {
        mensaje: 'Servidor funcionando correctamente',
        curso: 'Tecnologías Web',
        tecnologias: ['Node.js', 'Express', 'JavaScript']
    };
    res.json(datos);
});
app.get('/api/student', async (req, res) => {
    try {
        const filePath = path.join(__dirname, 'datos.json');
        const datos = await fs.readFile(filePath, 'utf-8');
        const studentData = JSON.parse(datos);
        res.json(studentData);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error reading JSON file' });
    }
});
app.get('/saludo', (req, res) => {
    res.send('Hola, buenas tardes');
});
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
