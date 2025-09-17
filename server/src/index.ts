import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import schemas
import {
  createUserInputSchema,
  loginInputSchema,
  updateUserInputSchema,
  createMusicGenerationInputSchema,
  createCreditPurchaseInputSchema
} from './schema';

// Import handlers
import { createUser } from './handlers/create_user';
import { loginUser } from './handlers/login_user';
import { getUserProfile } from './handlers/get_user_profile';
import { updateUser } from './handlers/update_user';
import { createMusicGeneration } from './handlers/create_music_generation';
import { getUserGenerations } from './handlers/get_user_generations';
import { getGenerationById } from './handlers/get_generation_by_id';
import { getGeneratedTracks } from './handlers/get_generated_tracks';
import { getCreditPackages } from './handlers/get_credit_packages';
import { createCreditPurchase } from './handlers/create_credit_purchase';
import { confirmCreditPurchase } from './handlers/confirm_credit_purchase';
import { getUserPurchases } from './handlers/get_user_purchases';
import { logoutUser } from './handlers/logout_user';
import { validateSession } from './handlers/validate_session';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // User authentication routes
  createUser: publicProcedure
    .input(createUserInputSchema)
    .mutation(({ input }) => createUser(input)),

  loginUser: publicProcedure
    .input(loginInputSchema)
    .mutation(({ input }) => loginUser(input)),

  logoutUser: publicProcedure
    .input(z.object({ sessionToken: z.string() }))
    .mutation(({ input }) => logoutUser(input.sessionToken)),

  validateSession: publicProcedure
    .input(z.object({ sessionToken: z.string() }))
    .query(({ input }) => validateSession(input.sessionToken)),

  // User profile routes
  getUserProfile: publicProcedure
    .input(z.object({ userId: z.number() }))
    .query(({ input }) => getUserProfile(input.userId)),

  updateUser: publicProcedure
    .input(z.object({ userId: z.number() }).merge(updateUserInputSchema))
    .mutation(({ input }) => {
      const { userId, ...updateData } = input;
      return updateUser(userId, updateData);
    }),

  // Music generation routes
  createMusicGeneration: publicProcedure
    .input(z.object({ userId: z.number() }).merge(createMusicGenerationInputSchema))
    .mutation(({ input }) => {
      const { userId, ...generationData } = input;
      return createMusicGeneration(userId, generationData);
    }),

  getUserGenerations: publicProcedure
    .input(z.object({ userId: z.number() }))
    .query(({ input }) => getUserGenerations(input.userId)),

  getGenerationById: publicProcedure
    .input(z.object({ userId: z.number(), generationId: z.number() }))
    .query(({ input }) => getGenerationById(input.userId, input.generationId)),

  getGeneratedTracks: publicProcedure
    .input(z.object({ generationId: z.number() }))
    .query(({ input }) => getGeneratedTracks(input.generationId)),

  // Credit system routes
  getCreditPackages: publicProcedure
    .query(() => getCreditPackages()),

  createCreditPurchase: publicProcedure
    .input(z.object({ userId: z.number() }).merge(createCreditPurchaseInputSchema))
    .mutation(({ input }) => {
      const { userId, ...purchaseData } = input;
      return createCreditPurchase(userId, purchaseData);
    }),

  confirmCreditPurchase: publicProcedure
    .input(z.object({ purchaseId: z.number(), paymentIntentId: z.string() }))
    .mutation(({ input }) => confirmCreditPurchase(input.purchaseId, input.paymentIntentId)),

  getUserPurchases: publicProcedure
    .input(z.object({ userId: z.number() }))
    .query(({ input }) => getUserPurchases(input.userId)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC server listening at port: ${port}`);
}

start();