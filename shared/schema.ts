import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Stock data types
export const stockQuoteSchema = z.object({
  symbol: z.string(),
  companyName: z.string(),
  currentPrice: z.number(),
  priceChange: z.number(),
  percentChange: z.number(),
  volume: z.number(),
  avgVolume: z.number(),
  high: z.number(),
  low: z.number(),
  open: z.number(),
  previousClose: z.number(),
});

export type StockQuote = z.infer<typeof stockQuoteSchema>;

export const bullishAnalysisSchema = z.object({
  symbol: z.string(),
  bullishScore: z.number(),
  bullishStrength: z.enum(["Strong Buy", "Moderate Buy", "Weak Buy", "Neutral"]),
  priceChange: z.number(),
  volumeChange: z.number(),
  trendIndicators: z.object({
    sma20: z.number().optional(),
    sma50: z.number().optional(),
    rsi: z.number().optional(),
    macdSignal: z.string().optional(),
  }),
});

export type BullishAnalysis = z.infer<typeof bullishAnalysisSchema>;

export const bearishAnalysisSchema = z.object({
  symbol: z.string(),
  bearishScore: z.number(),
  bearishStrength: z.enum(["Strong Sell", "Moderate Sell", "Weak Sell", "Neutral"]),
  priceChange: z.number(),
  volumeChange: z.number(),
});

export type BearishAnalysis = z.infer<typeof bearishAnalysisSchema>;

export const optionsDataSchema = z.object({
  symbol: z.string(),
  callVolume: z.number(),
  putVolume: z.number(),
  callPutRatio: z.number(),
  unusualActivity: z.boolean(),
  volumeVsAvg: z.number(),
  dominantSentiment: z.enum(["Bullish Calls", "Bearish Puts", "Neutral"]),
});

export type OptionsData = z.infer<typeof optionsDataSchema>;

export const earningsDataSchema = z.object({
  symbol: z.string(),
  quarter: z.string(),
  earningsDate: z.string(),
  expectedEPS: z.number(),
  consensusEPS: z.number(),
  estimateCount: z.number(),
  expectedBeatOrMiss: z.enum(["Beat", "Miss", "Meet"]),
});

export type EarningsData = z.infer<typeof earningsDataSchema>;

export const resistanceLevelSchema = z.object({
  price: z.number(),
  strength: z.enum(["Strong", "Moderate", "Weak"]),
  distance: z.number(),
});

export const resistanceLevelsSchema = z.object({
  symbol: z.string(),
  currentPrice: z.number(),
  levels: z.array(resistanceLevelSchema),
});

export type ResistanceLevel = z.infer<typeof resistanceLevelSchema>;
export type ResistanceLevels = z.infer<typeof resistanceLevelsSchema>;

export const pricePredictionSchema = z.object({
  symbol: z.string(),
  timeframe: z.string(),
  targetPrice: z.number(),
  currentPrice: z.number(),
  confidence: z.number(),
  factors: z.array(z.string()),
});

export type PricePrediction = z.infer<typeof pricePredictionSchema>;

export const stockAnalysisSchema = z.object({
  quote: stockQuoteSchema,
  bullishAnalysis: bullishAnalysisSchema.optional(),
  bearishAnalysis: bearishAnalysisSchema.optional(),
  options: optionsDataSchema.optional(),
  earnings: earningsDataSchema.optional(),
  resistance: resistanceLevelsSchema.optional(),
  predictions: z.array(pricePredictionSchema).optional(),
});

export type StockAnalysis = z.infer<typeof stockAnalysisSchema>;
