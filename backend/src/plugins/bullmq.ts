import fp from 'fastify-plugin';
import { FastifyInstance } from 'fastify';
import { Queue } from 'bullmq';

export default fp(async (fastify: FastifyInstance) => {
  // Assuming redis plugin is registered before this, we can reuse the connection or create a new one.
  // BullMQ requires a standard Redis connection configuration.
  
  const defaultQueue = new Queue('default', {
    connection: fastify.redis as any,
  });

  fastify.decorate('queue', defaultQueue);

  fastify.addHook('onClose', async (fastifyInstance) => {
    await fastifyInstance.queue.close();
  });
});

declare module 'fastify' {
  export interface FastifyInstance {
    queue: Queue;
  }
}
