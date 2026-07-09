import Fastify from 'fastify';
import swaggerPlugin from './plugins/swagger';
import jwtPlugin from './plugins/jwt';
import prismaPlugin from './plugins/prisma';
import redisPlugin from './plugins/redis';
import bullmqPlugin from './plugins/bullmq';

export async function buildApp() {
  const app = Fastify({
    logger: true,
  });

  // Register Plugins
  await app.register(swaggerPlugin);
  await app.register(jwtPlugin);
  await app.register(prismaPlugin);
  // await app.register(redisPlugin);
  await app.register(bullmqPlugin);

  // Health check route
  app.get('/health', async () => {
    return { status: 'ok' };
  });

  return app;
}
