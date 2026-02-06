export interface BitcoinTicker {
  ticker: {
    last_price: [string, string];
    market_id: string;
    volume: [string, string];
    quote_volume: [string, string];
    price_variation_24h: string;
    price_variation_7d: string;
    max_bid: [string, string];
    min_ask: [string, string];
  };
}

export interface BitcoinPrice {
  price: number;
  timestamp: string;
  error?: string;
}

import { readPreviousPrice, storeCurrentPrice } from './priceStorage';

export async function getBitcoinPrice(): Promise<BitcoinPrice> {
  try {
    // Intentar obtener precio actual
    const currentPrice = await fetchCurrentPrice();
    
    if (currentPrice.error) {
      // Si falla, obtener precio anterior como fallback
      console.log('API failed, using previous price as fallback');
      const previousPrice = await readPreviousPrice();
      
      return {
        price: previousPrice.price,
        timestamp: previousPrice.timestamp,
        error: `Usando precio anterior: ${currentPrice.error}`,
      };
    }
    
    // Si éxito, guardar para futuros fallbacks
    await storeCurrentPrice(currentPrice.price, currentPrice.timestamp);
    
    return currentPrice;
  } catch (error) {
    console.error('Error en getBitcoinPrice:', error);
    
    // Fallback extremo
    const previousPrice = await readPreviousPrice();
    return {
      price: previousPrice.price,
      timestamp: previousPrice.timestamp,
      error: 'Error crítico - usando precio anterior',
    };
  }
}

async function fetchCurrentPrice(): Promise<BitcoinPrice> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);
    
    const response = await fetch('https://www.buda.com/api/v2/markets/btc-clp/ticker', {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'application/json',
        'Accept-Language': 'es-CL,es;q=0.9,en;q=0.8',
      }
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }
    
    const data: BitcoinTicker = await response.json();
    const price = parseFloat(data.ticker.last_price[0]);
    
    return {
      price,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    return {
      price: 0,
      timestamp: new Date().toISOString(),
      error: error instanceof Error ? error.message : 'Error de conexión',
    };
  }
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatTimestamp(timestamp: string): string {
  return new Date(timestamp).toLocaleString('es-CL', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone: 'America/Santiago',
  });
}