const axios = require('axios');
const cheerio = require('cheerio');

/**
 * Fetches product details from Amazon using ASIN
 * @param {string} asin - Amazon Standard Identification Number
 * @returns {Object} Product details including title, bullets, and description
 */
async function fetchProductDetails(asin) {
  try {
    // Construct Amazon product URL
    const url = `https://www.amazon.com/dp/${asin}`;
    
    // Set headers to mimic a real browser
    const headers = {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
      'Accept-Language': 'en-US,en;q=0.5',
      'Accept-Encoding': 'gzip, deflate',
      'Connection': 'keep-alive',
      'Upgrade-Insecure-Requests': '1',
    };
    
    // Fetch the HTML content
    const response = await axios.get(url, { headers });
    const html = response.data;
    const $ = cheerio.load(html);
    
    // Extract product details
    const title = $('#productTitle').text().trim();
    
    // Extract bullet points
    const bullets = [];
    $('#feature-bullets ul li span').each((i, el) => {
      const bullet = $(el).text().trim();
      if (bullet) bullets.push(bullet);
    });
    
    // Extract product description
    let description = '';
    const descriptionElement = $('#productDescription p');
    if (descriptionElement.length > 0) {
      description = descriptionElement.text().trim();
    } else {
      // Try alternative selector
      const altDescription = $('.aplus-module-2 .premium-aplus-module-content');
      if (altDescription.length > 0) {
        description = altDescription.text().trim();
      }
    }
    
    return {
      asin,
      title,
      bullets,
      description,
      url
    };
  } catch (error) {
    console.error('Error fetching product details:', error.message);
    throw new Error(`Failed to fetch product details for ASIN: ${asin}`);
  }
}

module.exports = { fetchProductDetails };