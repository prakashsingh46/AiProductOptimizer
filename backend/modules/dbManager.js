const db = require('../config/db');

class DatabaseManager {
  /**
   * Save product data to the database
   * @param {Object} productData - Product data to save
   * @returns {Promise<Object>} Saved product record
   */
  static async saveProduct(productData) {
    try {
      const { asin, title, bullets, description, url } = productData;
      
      // Check if product already exists
      const [existing] = await db.execute(
        'SELECT id FROM products WHERE asin = ?',
        [asin]
      );
      
      if (existing.length > 0) {
        // Update existing product
        await db.execute(
          'UPDATE products SET title = ?, bullets = ?, description = ?, url = ? WHERE asin = ?',
          [title, JSON.stringify(bullets), description, url, asin]
        );
        return { asin, title, bullets, description, url, updated: true };
      } else {
        // Insert new product
        await db.execute(
          'INSERT INTO products (asin, title, bullets, description, url) VALUES (?, ?, ?, ?, ?)',
          [asin, title, JSON.stringify(bullets), description, url]
        );
        return { asin, title, bullets, description, url, updated: false };
      }
    } catch (error) {
      console.error('Error saving product:', error.message);
      throw new Error('Failed to save product data');
    }
  }

  /**
   * Save optimization data to the database
   * @param {string} asin - Product ASIN
   * @param {Object} optimizationData - Optimization data to save
   * @returns {Promise<Object>} Saved optimization record
   */
  static async saveOptimization(asin, optimizationData) {
    try {
      const { original, optimized } = optimizationData;
      
      const result = await db.execute(
        `INSERT INTO optimizations 
        (product_asin, original_title, optimized_title, original_bullets, optimized_bullets, 
        original_description, optimized_description, keywords) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          asin,
          original.title,
          optimized.title,
          JSON.stringify(original.bullets),
          JSON.stringify(optimized.bullets),
          original.description,
          optimized.description,
          JSON.stringify(optimized.keywords)
        ]
      );
      
      return {
        id: result[0].insertId,
        asin,
        ...optimizationData,
        created_at: new Date()
      };
    } catch (error) {
      console.error('Error saving optimization:', error.message);
      throw new Error('Failed to save optimization data');
    }
  }

  /**
   * Get optimization history for a product
   * @param {string} asin - Product ASIN
   * @returns {Promise<Array>} List of optimizations
   */
  static async getOptimizationHistory(asin) {
    try {
      const [rows] = await db.execute(
        `SELECT * FROM optimizations 
        WHERE product_asin = ? 
        ORDER BY created_at DESC`,
        [asin]
      );
      
      // Parse JSON fields
      return rows.map(row => ({
        ...row,
        original_bullets: JSON.parse(row.original_bullets),
        optimized_bullets: JSON.parse(row.optimized_bullets),
        keywords: JSON.parse(row.keywords)
      }));
    } catch (error) {
      console.error('Error fetching optimization history:', error.message);
      throw new Error('Failed to fetch optimization history');
    }
  }

  /**
   * Get all optimizations for a product with product details
   * @param {string} asin - Product ASIN
   * @returns {Promise<Object>} Product with optimization history
   */
  static async getProductWithOptimizations(asin) {
    try {
      // Get product details
      const [products] = await db.execute(
        'SELECT * FROM products WHERE asin = ?',
        [asin]
      );
      
      if (products.length === 0) {
        return null;
      }
      
      const product = {
        ...products[0],
        bullets: JSON.parse(products[0].bullets)
      };
      
      // Get optimization history
      const optimizations = await this.getOptimizationHistory(asin);
      
      return {
        product,
        optimizations
      };
    } catch (error) {
      console.error('Error fetching product with optimizations:', error.message);
      throw new Error('Failed to fetch product with optimizations');
    }
  }
}

module.exports = DatabaseManager;