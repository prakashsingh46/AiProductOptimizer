const express = require('express');
const router = express.Router();
const { fetchProductDetails } = require('../modules/amazonScraper');
const AIOptimizer = require('../modules/aiOptimizer');
const DatabaseManager = require('../modules/dbManager');
require('dotenv').config();

// Initialize AI Optimizer
const aiOptimizer = new AIOptimizer(process.env.GEMINI_API_KEY);

// Route to optimize product by ASIN
router.post('/optimize/:asin', async (req, res) => {
  try {
    const { asin } = req.params;
    
    if (!asin) {
      return res.status(400).json({ error: 'ASIN is required' });
    }
    
    // Fetch product details
    const productData = await fetchProductDetails(asin);
    
    // Save product to database
    await DatabaseManager.saveProduct(productData);
    
    // Optimize product content
    const optimizedContent = await aiOptimizer.optimizeProductContent(productData);
    
    // Save optimization to database
    const savedOptimization = await DatabaseManager.saveOptimization(asin, optimizedContent);
    
    res.json({
      asin,
      ...savedOptimization
    });
  } catch (error) {
    console.error('Error in /optimize/:asin route:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Route to optimize product content (POST method with data)
router.post('/optimize', async (req, res) => {
  try {
    const { title, bullets, description, asin } = req.body;
    
    if (!title || !bullets || !description) {
      return res.status(400).json({ error: 'Title, bullets, and description are required' });
    }
    
    const productData = {
      title,
      bullets,
      description
    };
    
    // Optimize product content
    const optimizedContent = await aiOptimizer.optimizeProductContent(productData);
    
    // Save optimization to database if ASIN is provided
    if (asin) {
      const savedOptimization = await DatabaseManager.saveOptimization(asin, optimizedContent);
      return res.json(savedOptimization);
    }
    
    res.json(optimizedContent);
  } catch (error) {
    console.error('Error in /optimize route:', error.message);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;