const { fetchProductDetails } = require('./modules/amazonScraper');

// Test with a sample ASIN
async function testScraper() {
  try {
    console.log('Testing Amazon product scraper...');
    
    // Using a sample ASIN (you can replace this with any valid ASIN)
    const asin = 'B073JYC4XM'; // Sample ASIN
    
    console.log(`Fetching product details for ASIN: ${asin}`);
    const productData = await fetchProductDetails(asin);
    
    console.log('Product Data:');
    console.log('Title:', productData.title);
    console.log('Bullets:', productData.bullets);
    console.log('Description:', productData.description.substring(0, 200) + '...');
    console.log('URL:', productData.url);
  } catch (error) {
    console.error('Test failed:', error.message);
  }
}

testScraper();