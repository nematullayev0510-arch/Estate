/**
 * Mock Data Scraper Logic for Uzbek Real Estate Sites (OLX, Uybor)
 * 
 * In a real backend (Node.js/Python), this would use libraries like Puppeteer, Cheerio, or BeautifulSoup
 * to scrape HTML content or intercept API calls from these platforms.
 * 
 * Example Python approach:
 * ```python
 * import requests
 * from bs4 import BeautifulSoup
 * 
 * def fetch_olx_listings(city="tashkent"):
 *     url = f"https://www.olx.uz/nedvizhimost/kvartiry/{city}/"
 *     response = requests.get(url)
 *     soup = BeautifulSoup(response.text, 'html.parser')
 *     # Parse listings...
 * ```
 */

export interface ScrapedListing {
  sourceId: string;
  sourcePlatform: 'OLX' | 'Uybor';
  title: string;
  location: {
    city: string;
    district: string;
    lat?: number;
    lng?: number;
  };
  priceUsd: number;
  priceUzs: number;
  propertyType: 'Apartment' | 'House' | 'Commercial';
  imageUrl: string;
}

/**
 * Simulates fetching and normalizing data from multiple sources.
 */
export const fetchMockListings = async (): Promise<ScrapedListing[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));

  return [
    {
      sourceId: 'olx-12345',
      sourcePlatform: 'OLX',
      title: 'Tashkent City Premium Apartment',
      location: {
        city: 'Tashkent',
        district: 'Shaykhontohur',
        lat: 41.311081,
        lng: 69.240562,
      },
      priceUsd: 150000,
      priceUzs: 1875000000, // Assuming 1 USD = 12500 UZS
      propertyType: 'Apartment',
      imageUrl: 'https://picsum.photos/seed/tashkentcity/800/600',
    },
    {
      sourceId: 'uybor-67890',
      sourcePlatform: 'Uybor',
      title: 'Samarkand Historic Center Villa',
      location: {
        city: 'Samarkand',
        district: 'Registan Square',
        lat: 39.654167,
        lng: 66.975833,
      },
      priceUsd: 250000,
      priceUzs: 3125000000,
      propertyType: 'House',
      imageUrl: 'https://picsum.photos/seed/samarkand/800/600',
    }
  ];
};
