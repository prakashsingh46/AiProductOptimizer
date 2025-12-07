const DatabaseManager = require('./modules/dbManager');

async function testDatabase() {
  try {
    console.log('Testing database functionality...');
    
    // Test product data
    const productData = {
      asin: 'B073JYC4XM',
      title: 'Test Product Title',
      bullets: ['Bullet point 1', 'Bullet point 2', 'Bullet point 3'],
      description: 'This is a test product description.',
      url: 'https://www.amazon.com/dp/B073JYC4XM'
    };
    
    // Test saving product
    console.log('Saving product...');
    const savedProduct = await DatabaseManager.saveProduct(productData);
    console.log('Product saved:', savedProduct);
    
    // Test optimization data
    const optimizationData = {
      original: {
        title: 'Test Product Title',
        bullets: ['Bullet point 1', 'Bullet point 2', 'Bullet point 3'],
        description: 'This is a test product description.'
      },
      optimized: {
        title: 'Improved Test Product Title',
        bullets: ['Enhanced bullet point 1', 'Enhanced bullet point 2', 'Enhanced bullet point 3'],
        description: 'This is an improved test product description.',
        keywords: ['test', 'product', 'enhanced']
      }
    };
    
    // Test saving optimization
    console.log('Saving optimization...');
    const savedOptimization = await DatabaseManager.saveOptimization('B073JYC4XM', optimizationData);
    console.log('Optimization saved:', savedOptimization);
    
    // Test retrieving product with optimizations
    console.log('Retrieving product with optimizations...');
    const productWithHistory = await DatabaseManager.getProductWithOptimizations('B073JYC4XM');
    console.log('Product with history:', JSON.stringify(productWithHistory, null, 2));
    
    console.log('Database test completed successfully!');
  } catch (error) {
    console.error('Database test failed:', error.message);
  }
}

testDatabase();