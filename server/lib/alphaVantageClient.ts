interface AlphaVantageQuote {
  "Global Quote": {
    "01. symbol": string;
    "02. open": string;
    "03. high": string;
    "04. low": string;
    "05. price": string;
    "06. volume": string;
    "07. latest trading day": string;
    "08. previous close": string;
    "09. change": string;
    "10. change percent": string;
  };
}

interface AlphaVantageTimeSeriesData {
  "Meta Data": {
    "2. Symbol": string;
  };
  "Time Series (Daily)": {
    [date: string]: {
      "1. open": string;
      "2. high": string;
      "3. low": string;
      "4. close": string;
      "5. volume": string;
    };
  };
}

export class AlphaVantageClient {
  private apiKey: string;
  private baseUrl = "https://www.alphavantage.co/query";

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async getQuote(symbol: string) {
    const url = `${this.baseUrl}?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${this.apiKey}`;
    const response = await fetch(url);
    const data: AlphaVantageQuote = await response.json();
    
    if (!data["Global Quote"] || !data["Global Quote"]["05. price"]) {
      throw new Error(`Unable to fetch quote for ${symbol}`);
    }

    const quote = data["Global Quote"];
    return {
      symbol: quote["01. symbol"],
      open: parseFloat(quote["02. open"]),
      high: parseFloat(quote["03. high"]),
      low: parseFloat(quote["04. low"]),
      price: parseFloat(quote["05. price"]),
      volume: parseInt(quote["06. volume"]),
      previousClose: parseFloat(quote["08. previous close"]),
      change: parseFloat(quote["09. change"]),
      changePercent: parseFloat(quote["10. change percent"].replace("%", "")),
    };
  }

  async getHistoricalData(symbol: string, outputSize: "compact" | "full" = "compact") {
    const url = `${this.baseUrl}?function=TIME_SERIES_DAILY&symbol=${symbol}&outputsize=${outputSize}&apikey=${this.apiKey}`;
    const response = await fetch(url);
    const data: AlphaVantageTimeSeriesData = await response.json();
    
    if (!data["Time Series (Daily)"]) {
      throw new Error(`Unable to fetch historical data for ${symbol}`);
    }

    const timeSeries = data["Time Series (Daily)"];
    return Object.entries(timeSeries).map(([date, values]) => ({
      date,
      open: parseFloat(values["1. open"]),
      high: parseFloat(values["2. high"]),
      low: parseFloat(values["3. low"]),
      close: parseFloat(values["4. close"]),
      volume: parseInt(values["5. volume"]),
    }));
  }

  async getTechnicalIndicator(
    symbol: string,
    indicator: "SMA" | "RSI" | "MACD",
    interval: "daily" | "weekly" | "monthly" = "daily",
    timePeriod: number = 20
  ) {
    let functionName = indicator;
    const url = `${this.baseUrl}?function=${functionName}&symbol=${symbol}&interval=${interval}&time_period=${timePeriod}&series_type=close&apikey=${this.apiKey}`;
    const response = await fetch(url);
    const data = await response.json();
    return data;
  }
}

export const createAlphaVantageClient = (apiKey: string) => {
  return new AlphaVantageClient(apiKey);
};
