import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port: number = parseInt(process.env.PORT || '3000', 10);
const host: string = '0.0.0.0';

const distPath = path.join(__dirname, 'dist');

// Serve static files from the dist directory
app.use(express.static(distPath));

// Health check endpoint for Cloud Run
app.get('/_healthz', (_req: Request, res: Response) => {
  res.status(200).send('healthy');
});

// For any other request, serve index.html for SPA client-side routing
app.get('*', (_req: Request, res: Response) => {
  const indexPath = path.join(distPath, 'index.html');
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.status(404).send('Application build not found. Please run npm run build.');
  }
});

const server = app.listen(port, host, () => {
  console.log(`Application successfully listening on http://${host}:${port}`);
});

process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing server');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT signal received: closing server');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});
