import { z } from 'zod';

// User schema
export const userSchema = z.object({
  id: z.number(),
  email: z.string().email(),
  password_hash: z.string(),
  first_name: z.string(),
  last_name: z.string(),
  credits: z.number().int().nonnegative(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type User = z.infer<typeof userSchema>;

// Input schema for user registration
export const createUserInputSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  first_name: z.string().min(1),
  last_name: z.string().min(1)
});

export type CreateUserInput = z.infer<typeof createUserInputSchema>;

// Input schema for user login
export const loginInputSchema = z.object({
  email: z.string().email(),
  password: z.string()
});

export type LoginInput = z.infer<typeof loginInputSchema>;

// Music generation request schema
export const musicGenerationRequestSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  prompt: z.string(),
  lyrics: z.string().nullable(),
  style: z.string().nullable(),
  duration_seconds: z.number().int().positive().nullable(),
  status: z.enum(['pending', 'processing', 'completed', 'failed']),
  credits_consumed: z.number().int().nonnegative(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type MusicGenerationRequest = z.infer<typeof musicGenerationRequestSchema>;

// Input schema for creating music generation request
export const createMusicGenerationInputSchema = z.object({
  prompt: z.string().min(1),
  lyrics: z.string().nullable().optional(),
  style: z.string().nullable().optional(),
  duration_seconds: z.number().int().positive().optional()
});

export type CreateMusicGenerationInput = z.infer<typeof createMusicGenerationInputSchema>;

// Generated track schema
export const generatedTrackSchema = z.object({
  id: z.number(),
  generation_request_id: z.number(),
  title: z.string(),
  file_url: z.string(),
  file_size_bytes: z.number().int().positive(),
  duration_seconds: z.number().int().positive(),
  created_at: z.coerce.date()
});

export type GeneratedTrack = z.infer<typeof generatedTrackSchema>;

// Payment gateway enum
export const paymentGatewaySchema = z.enum(['stripe', 'asaas']);
export type PaymentGateway = z.infer<typeof paymentGatewaySchema>;

// Credit package schema
export const creditPackageSchema = z.object({
  id: z.number(),
  name: z.string(),
  credits: z.number().int().positive(),
  price_usd: z.number().positive(),
  price_brl: z.number().positive(),
  is_active: z.boolean(),
  created_at: z.coerce.date()
});

export type CreditPackage = z.infer<typeof creditPackageSchema>;

// Credit purchase schema
export const creditPurchaseSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  credit_package_id: z.number(),
  payment_gateway: paymentGatewaySchema,
  payment_intent_id: z.string(),
  amount: z.number().positive(),
  currency: z.enum(['USD', 'BRL']),
  status: z.enum(['pending', 'completed', 'failed', 'cancelled']),
  credits_purchased: z.number().int().positive(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type CreditPurchase = z.infer<typeof creditPurchaseSchema>;

// Input schema for creating credit purchase
export const createCreditPurchaseInputSchema = z.object({
  credit_package_id: z.number(),
  payment_gateway: paymentGatewaySchema
});

export type CreateCreditPurchaseInput = z.infer<typeof createCreditPurchaseInputSchema>;

// User session schema
export const userSessionSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  session_token: z.string(),
  expires_at: z.coerce.date(),
  created_at: z.coerce.date()
});

export type UserSession = z.infer<typeof userSessionSchema>;

// Auth response schema
export const authResponseSchema = z.object({
  user: userSchema,
  session_token: z.string()
});

export type AuthResponse = z.infer<typeof authResponseSchema>;

// Update user input schema
export const updateUserInputSchema = z.object({
  first_name: z.string().min(1).optional(),
  last_name: z.string().min(1).optional(),
  email: z.string().email().optional()
});

export type UpdateUserInput = z.infer<typeof updateUserInputSchema>;