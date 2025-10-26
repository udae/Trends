import type { EarningsData } from "@shared/schema";

// TODO: Replace with real earnings API (Financial Modeling Prep, Alpha Vantage, etc.)
export class EarningsDataProvider {
  // Mock earnings data for demonstration
  private mockEarningsData: Record<string, Omit<EarningsData, "symbol">> = {
    AAPL: {
      quarter: "Q3 2025",
      earningsDate: "Oct 28",
      expectedEPS: 3.45,
      consensusEPS: 3.20,
      estimateCount: 24,
      expectedBeatOrMiss: "Beat",
    },
    NVDA: {
      quarter: "Q3 2025",
      earningsDate: "Oct 29",
      expectedEPS: 5.20,
      consensusEPS: 4.95,
      estimateCount: 28,
      expectedBeatOrMiss: "Beat",
    },
    MSFT: {
      quarter: "Q3 2025",
      earningsDate: "Oct 30",
      expectedEPS: 2.85,
      consensusEPS: 2.88,
      estimateCount: 32,
      expectedBeatOrMiss: "Miss",
    },
    TSLA: {
      quarter: "Q3 2025",
      earningsDate: "Oct 31",
      expectedEPS: 1.12,
      consensusEPS: 0.98,
      estimateCount: 22,
      expectedBeatOrMiss: "Beat",
    },
    GOOGL: {
      quarter: "Q3 2025",
      earningsDate: "Nov 1",
      expectedEPS: 1.85,
      consensusEPS: 1.87,
      estimateCount: 30,
      expectedBeatOrMiss: "Meet",
    },
    AMD: {
      quarter: "Q3 2025",
      earningsDate: "Nov 1",
      expectedEPS: 0.92,
      consensusEPS: 0.85,
      estimateCount: 26,
      expectedBeatOrMiss: "Beat",
    },
    META: {
      quarter: "Q3 2025",
      earningsDate: "Nov 4",
      expectedEPS: 4.65,
      consensusEPS: 4.40,
      estimateCount: 35,
      expectedBeatOrMiss: "Beat",
    },
    AMZN: {
      quarter: "Q3 2025",
      earningsDate: "Nov 4",
      expectedEPS: 1.28,
      consensusEPS: 1.18,
      estimateCount: 34,
      expectedBeatOrMiss: "Beat",
    },
    NFLX: {
      quarter: "Q3 2025",
      earningsDate: "Nov 5",
      expectedEPS: 4.52,
      consensusEPS: 4.28,
      estimateCount: 29,
      expectedBeatOrMiss: "Beat",
    },
    COIN: {
      quarter: "Q3 2025",
      earningsDate: "Nov 5",
      expectedEPS: 1.45,
      consensusEPS: 1.32,
      estimateCount: 18,
      expectedBeatOrMiss: "Beat",
    },
    SHOP: {
      quarter: "Q3 2025",
      earningsDate: "Nov 6",
      expectedEPS: 0.28,
      consensusEPS: 0.25,
      estimateCount: 24,
      expectedBeatOrMiss: "Beat",
    },
    SQ: {
      quarter: "Q3 2025",
      earningsDate: "Nov 6",
      expectedEPS: 0.65,
      consensusEPS: 0.66,
      estimateCount: 20,
      expectedBeatOrMiss: "Meet",
    },
    SNAP: {
      quarter: "Q3 2025",
      earningsDate: "Nov 7",
      expectedEPS: -0.02,
      consensusEPS: -0.01,
      estimateCount: 22,
      expectedBeatOrMiss: "Miss",
    },
    UBER: {
      quarter: "Q3 2025",
      earningsDate: "Nov 7",
      expectedEPS: 1.12,
      consensusEPS: 1.05,
      estimateCount: 27,
      expectedBeatOrMiss: "Beat",
    },
    PLTR: {
      quarter: "Q3 2025",
      earningsDate: "Nov 8",
      expectedEPS: 0.18,
      consensusEPS: 0.16,
      estimateCount: 16,
      expectedBeatOrMiss: "Beat",
    },
    ROKU: {
      quarter: "Q3 2025",
      earningsDate: "Nov 8",
      expectedEPS: -0.45,
      consensusEPS: -0.44,
      estimateCount: 19,
      expectedBeatOrMiss: "Meet",
    },
    SNOW: {
      quarter: "Q3 2025",
      earningsDate: "Nov 1",
      expectedEPS: 0.25,
      consensusEPS: 0.22,
      estimateCount: 25,
      expectedBeatOrMiss: "Beat",
    },
    DKNG: {
      quarter: "Q3 2025",
      earningsDate: "Nov 4",
      expectedEPS: 0.42,
      consensusEPS: 0.43,
      estimateCount: 21,
      expectedBeatOrMiss: "Meet",
    },
    SPOT: {
      quarter: "Q3 2025",
      earningsDate: "Nov 5",
      expectedEPS: 1.85,
      consensusEPS: 1.72,
      estimateCount: 23,
      expectedBeatOrMiss: "Beat",
    },
    ZM: {
      quarter: "Q3 2025",
      earningsDate: "Nov 7",
      expectedEPS: 1.15,
      consensusEPS: 1.16,
      estimateCount: 20,
      expectedBeatOrMiss: "Meet",
    },
  };

  getEarningsData(symbol: string): EarningsData | null {
    const data = this.mockEarningsData[symbol];
    if (!data) return null;

    return {
      symbol,
      ...data,
    };
  }

  getAllEarningsThisWeekAndNext(): EarningsData[] {
    return Object.keys(this.mockEarningsData).map(symbol => ({
      symbol,
      ...this.mockEarningsData[symbol],
    }));
  }
}

export const earningsDataProvider = new EarningsDataProvider();
