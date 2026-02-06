export interface StoredPrice {
  price: number;
  timestamp: string;
  lastUpdated: string;
}

// Función para leer precio anterior (simulado con variable global)
let storedPrice: StoredPrice | null = null;

export async function readPreviousPrice(): Promise<StoredPrice> {
  try {
    // En un entorno real, podrías leer esto de un archivo o base de datos
    // Para GitHub Actions, simulamos con una variable que persiste entre builds
    if (storedPrice) {
      return storedPrice;
    }
    
    // Precio de fallback si no hay datos previos
    return {
      price: 58000000,
      timestamp: new Date().toISOString(),
      lastUpdated: 'Datos iniciales',
    };
  } catch (error) {
    console.error('Error reading previous price:', error);
    return {
      price: 58000000,
      timestamp: new Date().toISOString(),
      lastUpdated: 'Error al leer datos previos',
    };
  }
}

export async function storeCurrentPrice(price: number, timestamp: string): Promise<void> {
  try {
    storedPrice = {
      price,
      timestamp,
      lastUpdated: new Date().toISOString(),
    };
    
    // En un entorno real, guardarías esto en un archivo
    // Para GitHub Actions, esto persistirá durante la ejecución del workflow
    console.log('Price stored:', storedPrice);
  } catch (error) {
    console.error('Error storing price:', error);
  }
}