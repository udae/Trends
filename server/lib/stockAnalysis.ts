import type { BullishAnalysis, BearishAnalysis, ResistanceLevels, PricePrediction, OptionsData } from "@shared/schema";

interface HistoricalDataPoint {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export class StockAnalyzer {
  calculateBullishAnalysis(
    symbol: string,
    currentPrice: number,
    priceChange: number,
    percentChange: number,
    historicalData: HistoricalDataPoint[]
  ): BullishAnalysis {
    let bullishScore = 50; // Start neutral

    // Price momentum (up to 30 points)
    if (percentChange > 5) bullishScore += 30;
    else if (percentChange > 3) bullishScore += 20;
    else if (percentChange > 1) bullishScore += 10;
    else if (percentChange > 0) bullishScore += 5;

    // Calculate SMA 20
    const sma20 = this.calculateSMA(historicalData, 20);
    if (currentPrice > sma20) bullishScore += 15;

    // Calculate SMA 50
    const sma50 = this.calculateSMA(historicalData, 50);
    if (currentPrice > sma50) bullishScore += 10;

    // Volume analysis (up to 15 points)
    const avgVolume = this.calculateAverageVolume(historicalData, 20);
    const currentVolume = historicalData[0]?.volume || 0;
    const volumeChange = ((currentVolume - avgVolume) / avgVolume) * 100;
    
    if (volumeChange > 50) bullishScore += 15;
    else if (volumeChange > 25) bullishScore += 10;
    else if (volumeChange > 10) bullishScore += 5;

    // Determine strength
    let bullishStrength: BullishAnalysis["bullishStrength"];
    if (bullishScore >= 80) bullishStrength = "Strong Buy";
    else if (bullishScore >= 60) bullishStrength = "Moderate Buy";
    else if (bullishScore >= 45) bullishStrength = "Weak Buy";
    else bullishStrength = "Neutral";

    return {
      symbol,
      bullishScore,
      bullishStrength,
      priceChange: percentChange,
      volumeChange,
      trendIndicators: {
        sma20,
        sma50,
      },
    };
  }

  calculateBearishAnalysis(
    symbol: string,
    priceChange: number,
    percentChange: number,
    historicalData: HistoricalDataPoint[]
  ): BearishAnalysis {
    let bearishScore = 50; // Start neutral

    // Negative price momentum (up to 30 points)
    if (percentChange < -5) bearishScore += 30;
    else if (percentChange < -3) bearishScore += 20;
    else if (percentChange < -1) bearishScore += 10;
    else if (percentChange < 0) bearishScore += 5;

    // Price below moving averages
    const currentPrice = historicalData[0]?.close || 0;
    const sma20 = this.calculateSMA(historicalData, 20);
    if (currentPrice < sma20) bearishScore += 15;

    const sma50 = this.calculateSMA(historicalData, 50);
    if (currentPrice < sma50) bearishScore += 10;

    // High volume on down days
    const avgVolume = this.calculateAverageVolume(historicalData, 20);
    const currentVolume = historicalData[0]?.volume || 0;
    const volumeChange = ((currentVolume - avgVolume) / avgVolume) * 100;
    
    if (volumeChange > 50 && percentChange < 0) bearishScore += 15;
    else if (volumeChange > 25 && percentChange < 0) bearishScore += 10;

    // Determine strength
    let bearishStrength: BearishAnalysis["bearishStrength"];
    if (bearishScore >= 80) bearishStrength = "Strong Sell";
    else if (bearishScore >= 60) bearishStrength = "Moderate Sell";
    else if (bearishScore >= 45) bearishStrength = "Weak Sell";
    else bearishStrength = "Neutral";

    return {
      symbol,
      bearishScore,
      bearishStrength,
      priceChange: percentChange,
      volumeChange,
    };
  }

  calculateResistanceLevels(
    symbol: string,
    currentPrice: number,
    historicalData: HistoricalDataPoint[]
  ): ResistanceLevels {
    const highs = historicalData.slice(0, 60).map(d => d.high);
    const lows = historicalData.slice(0, 60).map(d => d.low);
    
    // Find local maxima/minima as resistance levels
    const resistanceLevels: Array<{ price: number; count: number }> = [];
    
    for (let i = 1; i < highs.length - 1; i++) {
      if (highs[i] > highs[i - 1] && highs[i] > highs[i + 1]) {
        const existingLevel = resistanceLevels.find(r => Math.abs(r.price - highs[i]) < currentPrice * 0.01);
        if (existingLevel) {
          existingLevel.count++;
        } else {
          resistanceLevels.push({ price: highs[i], count: 1 });
        }
      }
    }

    // Sort by count (strength) and filter to levels above current price
    const significantLevels = resistanceLevels
      .filter(r => r.price > currentPrice)
      .sort((a, b) => b.count - a.count)
      .slice(0, 3)
      .map(r => ({
        price: r.price,
        strength: (r.count >= 3 ? "Strong" : r.count >= 2 ? "Moderate" : "Weak") as "Strong" | "Moderate" | "Weak",
        distance: ((r.price - currentPrice) / currentPrice) * 100,
      }));

    return {
      symbol,
      currentPrice,
      levels: significantLevels,
    };
  }

  calculatePricePredictions(
    symbol: string,
    currentPrice: number,
    bullishAnalysis: BullishAnalysis,
    historicalData: HistoricalDataPoint[]
  ): PricePrediction[] {
    const momentum = bullishAnalysis.bullishScore - 50; // -50 to +50
    const volatility = this.calculateVolatility(historicalData, 20);
    
    // 1 week prediction
    const weeklyChange = (momentum / 100) * 0.04 * currentPrice; // 4% max move
    const weekTarget = currentPrice + weeklyChange;
    const weekConfidence = Math.min(95, Math.max(50, 75 + momentum * 0.4));

    // 2 week prediction
    const biWeeklyChange = (momentum / 100) * 0.08 * currentPrice; // 8% max move
    const biWeekTarget = currentPrice + biWeeklyChange;
    const biWeekConfidence = Math.min(90, Math.max(40, 70 + momentum * 0.3));

    const factors: string[] = [];
    if (bullishAnalysis.bullishScore > 70) factors.push("Strong momentum indicators");
    if (bullishAnalysis.volumeChange > 30) factors.push("Unusual volume activity");
    if (bullishAnalysis.trendIndicators.sma20 && currentPrice > bullishAnalysis.trendIndicators.sma20) {
      factors.push("Price above key moving averages");
    }

    return [
      {
        symbol,
        timeframe: "1 Week",
        targetPrice: weekTarget,
        currentPrice,
        confidence: Math.round(weekConfidence),
        factors: factors.length > 0 ? factors : ["Technical momentum", "Price trend analysis"],
      },
      {
        symbol,
        timeframe: "2 Weeks",
        targetPrice: biWeekTarget,
        currentPrice,
        confidence: Math.round(biWeekConfidence),
        factors: factors.length > 0 ? factors : ["Trend continuation", "Market sentiment"],
      },
    ];
  }

  // Mock options data generator (TODO: Replace with real options API)
  generateMockOptionsData(symbol: string, percentChange: number): OptionsData {
    const baseCallVolume = Math.floor(Math.random() * 50000) + 10000;
    const basePutVolume = Math.floor(Math.random() * 50000) + 10000;
    
    // Skew based on price movement
    let callVolume = baseCallVolume;
    let putVolume = basePutVolume;
    
    if (percentChange > 2) {
      callVolume = baseCallVolume * 1.8;
      putVolume = basePutVolume * 0.6;
    } else if (percentChange < -2) {
      callVolume = baseCallVolume * 0.6;
      putVolume = basePutVolume * 1.8;
    }

    const callPutRatio = callVolume / putVolume;
    const avgVolume = (callVolume + putVolume) / 2;
    const normalVolume = 30000;
    const volumeVsAvg = ((avgVolume - normalVolume) / normalVolume) * 100;
    const unusualActivity = Math.abs(volumeVsAvg) > 50 || Math.abs(callPutRatio - 1) > 0.5;

    let dominantSentiment: OptionsData["dominantSentiment"];
    if (callPutRatio > 1.3) dominantSentiment = "Bullish Calls";
    else if (callPutRatio < 0.7) dominantSentiment = "Bearish Puts";
    else dominantSentiment = "Neutral";

    return {
      symbol,
      callVolume: Math.round(callVolume),
      putVolume: Math.round(putVolume),
      callPutRatio: parseFloat(callPutRatio.toFixed(2)),
      unusualActivity,
      volumeVsAvg: parseFloat(volumeVsAvg.toFixed(1)),
      dominantSentiment,
    };
  }

  private calculateSMA(data: HistoricalDataPoint[], period: number): number {
    if (data.length < period) return data[0]?.close || 0;
    const sum = data.slice(0, period).reduce((acc, d) => acc + d.close, 0);
    return sum / period;
  }

  private calculateAverageVolume(data: HistoricalDataPoint[], period: number): number {
    if (data.length < period) return data[0]?.volume || 0;
    const sum = data.slice(0, period).reduce((acc, d) => acc + d.volume, 0);
    return sum / period;
  }

  private calculateVolatility(data: HistoricalDataPoint[], period: number): number {
    if (data.length < period) return 0;
    const returns = data.slice(0, period - 1).map((d, i) => {
      const nextClose = data[i + 1]?.close || d.close;
      return (d.close - nextClose) / nextClose;
    });
    const mean = returns.reduce((a, b) => a + b, 0) / returns.length;
    const variance = returns.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / returns.length;
    return Math.sqrt(variance);
  }
}

export const stockAnalyzer = new StockAnalyzer();
