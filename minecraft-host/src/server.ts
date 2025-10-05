import express from 'express';
import { ServerController } from './controllers/serverController';
import { config } from './config/index';

const app = express();
const serverController = new ServerController();

app.use(express.json());

app.post('/start', (req, res) => {
    serverController.startServer(req.body)
        .then(() => res.status(200).send('Server started successfully'))
        .catch(err => res.status(500).send(`Error starting server: ${err.message}`));
});

app.post('/stop', (req, res) => {
    serverController.stopServer()
        .then(() => res.status(200).send('Server stopped successfully'))
        .catch(err => res.status(500).send(`Error stopping server: ${err.message}`));
});

const PORT = config.port || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});