import fp from 'fastify-plugin';
import { FastifyInstance } from 'fastify';
import Redis from 'ioredis';
import { appConfig } from '../config';

export default fp(async (fastify: FastifyInstance) => {
  const redis = new Redis(appConfig.redisUrl, {
    maxRetriesPerRequest: null,
  });

  redis.on('error', (err) => {
    fastify.log.error(err, 'Redis connection error');
  });

  fastify.decorate('redis', redis);

  fastify.addHook('onClose', async (fastifyInstance) => {
    await fastifyInstance.redis.quit();
  });
});

declare module 'fastify' {
  export interface FastifyInstance {
    redis: Redis;
  }
}
