import express from 'express';
import dotenv from 'dotenv';
import  connectDB  from './src/config/db.conf.js';
import routes from './src/routes/index.js';

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

app.use (express.json());

 connectDB();

app.get('/', (req, res) => {
    res.send('API Ecommerce con MongoDB');
});

app.use('/api', routes);

app.use(( req, res) => {
    res.status(404).json({ error: 'route not found', method: req.method, url: req.originalUrl });
});

app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});