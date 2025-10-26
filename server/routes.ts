import type { Express } from "express";
import { createServer, type Server } from "http";
import { createAlphaVantageClient } from "./lib/alphaVantageClient";
import { stockAnalyzer } from "./lib/stockAnalysis";
import { earningsDataProvider } from "./lib/earningsData";
import type { StockAnalysis } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  const ALPHA_VANTAGE_API_KEY = process.env.ALPHA_VANTAGE_API_KEY || "demo";
  const alphaVantage = createAlphaVantageClient(ALPHA_VANTAGE_API_KEY);

  // Popular stocks to track (with earnings this week and next)
  const TRACKED_SYMBOLS = [
    "AAPL", "NVDA", "MSFT", "TSLA", "GOOGL", "AMD", "META", "AMZN",
    "NFLX", "COIN", "SHOP", "SQ", "SNAP", "UBER", "PLTR", "ROKU",
    "SNOW", "DKNG", "SPOT", "ZM"
  ];

  // Cache for stock data (5 minute TTL)
  const stockCache = new Map<string, { data: StockAnalysis; timestamp: number }>();
  const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

  // Helper to get stock analysis
  async function getStockAnalysis(symbol: string): Promise<StockAnalysis> {
    const cached = stockCache.get(symbol);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      return cached.data;
    }

    try {
      // Fetch quote and historical data
      const [quote, historicalData] = await Promise.all([
        alphaVantage.getQuote(symbol),
        alphaVantage.getHistoricalData(symbol, "compact"),
      ]);

      // Calculate average volume (last 20 days)
      const avgVolume = historicalData
        .slice(0, 20)
        .reduce((sum, d) => sum + d.volume, 0) / 20;

      // Build stock quote
      const stockQuote = {
        symbol: quote.symbol,
        companyName: symbol, // TODO: Fetch company name from API
        currentPrice: quote.price,
        priceChange: quote.change,
        percentChange: quote.changePercent,
        volume: quote.volume,
        avgVolume: Math.round(avgVolume),
        high: quote.high,
        low: quote.low,
        open: quote.open,
        previousClose: quote.previousClose,
      };

      // Calculate analyses
      const bullishAnalysis = stockAnalyzer.calculateBullishAnalysis(
        symbol,
        quote.price,
        quote.change,
        quote.changePercent,
        historicalData
      );

      const bearishAnalysis = stockAnalyzer.calculateBearishAnalysis(
        symbol,
        quote.change,
        quote.changePercent,
        historicalData
      );

      const resistance = stockAnalyzer.calculateResistanceLevels(
        symbol,
        quote.price,
        historicalData
      );

      const predictions = stockAnalyzer.calculatePricePredictions(
        symbol,
        quote.price,
        bullishAnalysis,
        historicalData
      );

      const options = stockAnalyzer.generateMockOptionsData(symbol, quote.changePercent);
      const earnings = earningsDataProvider.getEarningsData(symbol);

      const analysis: StockAnalysis = {
        quote: stockQuote,
        bullishAnalysis,
        bearishAnalysis,
        resistance,
        predictions,
        options,
        earnings: earnings || undefined,
      };

      // Cache the result
      stockCache.set(symbol, { data: analysis, timestamp: Date.now() });

      return analysis;
    } catch (error) {
      console.error(`Error fetching data for ${symbol}:`, error);
      throw error;
    }
  }

  // Get all bullish stocks
  app.get("/api/stocks/bullish", async (req, res) => {
    try {
      const analyses = await Promise.all(
        TRACKED_SYMBOLS.map(symbol => getStockAnalysis(symbol))
      );

      // Filter for bullish stocks and sort by score
      const bullishStocks = analyses
        .filter(a => a.bullishAnalysis && a.bullishAnalysis.bullishScore >= 60)
        .sort((a, b) => (b.bullishAnalysis?.bullishScore || 0) - (a.bullishAnalysis?.bullishScore || 0));

      res.json(bullishStocks);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch bullish stocks" });
    }
  });

  // Get all bearish stocks
  app.get("/api/stocks/bearish", async (req, res) => {
    try {
      const analyses = await Promise.all(
        TRACKED_SYMBOLS.map(symbol => getStockAnalysis(symbol))
      );

      // Filter for bearish stocks and sort by score
      const bearishStocks = analyses
        .filter(a => a.bearishAnalysis && a.bearishAnalysis.bearishScore >= 60)
        .sort((a, b) => (b.bearishAnalysis?.bearishScore || 0) - (a.bearishAnalysis?.bearishScore || 0));

      res.json(bearishStocks);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch bearish stocks" });
    }
  });

  // Get specific stock analysis
  app.get("/api/stocks/:symbol", async (req, res) => {
    try {
      const { symbol } = req.params;
      const analysis = await getStockAnalysis(symbol.toUpperCase());
      res.json(analysis);
    } catch (error) {
      res.status(404).json({ error: "Stock not found" });
    }
  });

  // Get stocks with unusual options volume
  app.get("/api/stocks/options/unusual", async (req, res) => {
    try {
      const analyses = await Promise.all(
        TRACKED_SYMBOLS.map(symbol => getStockAnalysis(symbol))
      );

      const unusualOptions = analyses
        .filter(a => a.options?.unusualActivity)
        .sort((a, b) => Math.abs(b.options?.volumeVsAvg || 0) - Math.abs(a.options?.volumeVsAvg || 0));

      res.json(unusualOptions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch unusual options data" });
    }
  });

  // Get market summary
  app.get("/api/market/summary", async (req, res) => {
    try {
      const analyses = await Promise.all(
        TRACKED_SYMBOLS.map(symbol => getStockAnalysis(symbol))
      );

      const bullishCount = analyses.filter(a => a.bullishAnalysis && a.bullishAnalysis.bullishScore >= 60).length;
      const bearishCount = analyses.filter(a => a.bearishAnalysis && a.bearishAnalysis.bearishScore >= 60).length;
      const unusualVolumeCount = analyses.filter(a => a.options?.unusualActivity).length;

      res.json({
        bullishStocks: bullishCount,
        bearishStocks: bearishCount,
        unusualOptionsActivity: unusualVolumeCount,
        totalTracked: TRACKED_SYMBOLS.length,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch market summary" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
