const AIOptimizer = require('./modules/aiOptimizer');
require('dotenv').config();

// Test with sample product data
async function testAI() {
  try {
    console.log('Testing AI optimization...');
    
    // Initialize AI Optimizer
    const aiOptimizer = new AIOptimizer(process.env.GEMINI_API_KEY);
    
    // Sample product data
    const productData = {
      title: "Wireless Bluetooth Earbuds with Charging Case, 5.0 Earphones Sports Waterproof Stereo Headphones with Mic for iPhone Samsung Android Phones",
      bullets: [
        "【Bluetooth 5.0 Technology】 These wireless earbuds are equipped with the latest Bluetooth 5.0 technology, providing a more stable connection and faster transmission speed. Enjoy music or calls without interruption.",
        "【Stereo Sound & HD Calling】 Experience crystal-clear sound quality with these stereo headphones. The built-in microphone ensures clear hands-free calls.",
        "【Comfortable Fit】 Ergonomically designed earbuds with multiple ear tip sizes for a secure and comfortable fit during sports or daily activities.",
        "【Waterproof Design】 IPX5 water-resistant rating protects against sweat and light rain, perfect for workouts and outdoor activities.",
        "【Long Battery Life】 Up to 6 hours of playtime on a single charge, with the charging case providing an additional 24 hours of battery life."
      ],
      description: "These premium wireless earbuds offer exceptional sound quality and comfort for all-day wear. Featuring the latest Bluetooth technology, they connect seamlessly to your devices. Perfect for music lovers, athletes, and busy professionals who need reliable audio on the go."
    };
    
    console.log('Original Title:', productData.title);
    console.log('Original Bullets:', productData.bullets);
    console.log('Original Description:', productData.description.substring(0, 100) + '...');
    
    // Optimize product content
    console.log('\nOptimizing product content...\n');
    const optimizedContent = await aiOptimizer.optimizeProductContent(productData);
    
    console.log('Optimized Title:', optimizedContent.optimized.title);
    console.log('Optimized Bullets:', optimizedContent.optimized.bullets);
    console.log('Optimized Description:', optimizedContent.optimized.description.substring(0, 100) + '...');
    console.log('Keywords:', optimizedContent.optimized.keywords);
  } catch (error) {
    console.error('Test failed:', error.message);
  }
}

testAI();