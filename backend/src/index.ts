import { config } from 'dotenv';
config();

import { buildApp } from './app';
import { appConfig } from './config';

async function start() {
  const app = await buildApp();

  try {
    await app.listen({ port: appConfig.port, host: appConfig.host });
    console.log(`Server listening at http://${appConfig.host}:${appConfig.port}`);
    console.log(`Swagger docs available at http://${appConfig.host}:${appConfig.port}/docs`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

start();
