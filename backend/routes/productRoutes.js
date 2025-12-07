const express = require('express');
const router = express.Router();
const { fetchProductDetails } = require('../modules/amazonScraper');
const DatabaseManager = require('../modules/dbManager');

// Route to fetch product details by ASIN
router.get('/product/:asin', async (req, res) => {
  try {
    const { asin } = req.params;
    
    if (!asin) {
      return res.status(400).json({ error: 'ASIN is required' });
    }
    
    const productData = await fetchProductDetails(asin);
    
    // Save product to database
    await DatabaseManager.saveProduct(productData);
    
    res.json(productData);
  } catch (error) {
    console.error('Error in /product/:asin route:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Route to fetch product details by ASIN (POST method)
router.post('/product', async (req, res) => {
  try {
    const { asin } = req.body;
    
    if (!asin) {
      return res.status(400).json({ error: 'ASIN is required' });
    }
    
    const productData = await fetchProductDetails(asin);
    
    // Save product to database
    await DatabaseManager.saveProduct(productData);
    
    res.json(productData);
  } catch (error) {
    console.error('Error in /product route:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Route to get product with optimization history
router.get('/product/:asin/history', async (req, res) => {
  try {
    const { asin } = req.params;
    
    if (!asin) {
      return res.status(400).json({ error: 'ASIN is required' });
    }
    
    const productWithHistory = await DatabaseManager.getProductWithOptimizations(asin);
    
    if (!productWithHistory) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    res.json(productWithHistory);
  } catch (error) {
    console.error('Error in /product/:asin/history route:', error.message);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;