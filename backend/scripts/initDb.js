const db = require('../config/db');

async function initDatabase() {
  try {
    // Create database if it doesn't exist
    await db.query(`CREATE DATABASE IF NOT EXISTS amazon_optimizer`);
    console.log('Database created or already exists');
    
    // Use the database
    await db.query(`USE amazon_optimizer`);
    
    // Create products table
    await db.query(`
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        asin VARCHAR(20) UNIQUE NOT NULL,
        title TEXT,
        bullets JSON,
        description TEXT,
        url VARCHAR(500),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('Products table created or already exists');
    
    // Create optimizations table
    await db.query(`
      CREATE TABLE IF NOT EXISTS optimizations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        product_asin VARCHAR(20) NOT NULL,
        original_title TEXT,
        optimized_title TEXT,
        original_bullets JSON,
        optimized_bullets JSON,
        original_description TEXT,
        optimized_description TEXT,
        keywords JSON,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (product_asin) REFERENCES products(asin) ON DELETE CASCADE
      )
    `);
    console.log('Optimizations table created or already exists');
    
    console.log('Database initialization complete');
    process.exit(0);
  } catch (error) {
    console.error('Error initializing database:', error.message);
    process.exit(1);
  }
}

initDatabase();