import axios from 'axios';
import { logger } from '../config/logger';

export async function geocodeAddress(
  address: string
): Promise<{ longitude: number; latitude: number } | null> {
  try {
    const country = process.env.GEO_COUNTRY || 'br';
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
      address
    )}&countrycodes=${country}`;

    const response = await axios.get(url, {
      headers: { 'User-Agent': 'ozmap-challenge' },
    });

    if (response.data.length === 0) return null;

    const location = response.data[0];
    return {
      longitude: parseFloat(location.lon),
      latitude: parseFloat(location.lat),
    };
  } catch (error) {
    logger.error('Geocoding error:', error);
    return null;
  }
}
