const { GoogleGenerativeAI } = require('@google/generative-ai');

/**
 * Optimizes Amazon product content using AI
 */
class AIOptimizer {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: "gemini-pro" });
  }

  /**
   * Generates an improved title for the product
   * @param {string} originalTitle - Original product title
   * @returns {Promise<string>} Optimized title
   */
  async optimizeTitle(originalTitle) {
    try {
      const prompt = `Optimize this Amazon product title to be more keyword-rich and readable while maintaining its meaning. 
      Make it appealing to customers and optimized for search algorithms.
      
      Original title: "${originalTitle}"
      
      Return only the optimized title, nothing else.`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text().trim();
    } catch (error) {
      console.error('Error optimizing title:', error.message);
      throw new Error('Failed to optimize title');
    }
  }

  /**
   * Rewrites bullet points to be clearer and more concise
   * @param {Array<string>} originalBullets - Original bullet points
   * @returns {Promise<Array<string>>} Optimized bullet points
   */
  async optimizeBullets(originalBullets) {
    try {
      const bulletsText = originalBullets.join('\n');
      const prompt = `Rewrite these Amazon product bullet points to be clear, concise, and persuasive.
      Maintain all key information but improve clarity and impact.
      Each bullet point should be on a separate line in your response.
      
      Original bullet points:
      ${bulletsText}
      
      Return only the optimized bullet points, one per line, nothing else.`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text().trim().split('\n').filter(bullet => bullet.trim() !== '');
    } catch (error) {
      console.error('Error optimizing bullets:', error.message);
      throw new Error('Failed to optimize bullet points');
    }
  }

  /**
   * Enhances the product description to be more persuasive but compliant
   * @param {string} originalDescription - Original product description
   * @returns {Promise<string>} Optimized description
   */
  async optimizeDescription(originalDescription) {
    try {
      const prompt = `Enhance this Amazon product description to be more persuasive and engaging while remaining compliant with Amazon's policies.
      Highlight key benefits and features without making unsubstantiated claims.
      
      Original description: "${originalDescription}"
      
      Return only the optimized description, nothing else.`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text().trim();
    } catch (error) {
      console.error('Error optimizing description:', error.message);
      throw new Error('Failed to optimize description');
    }
  }

  /**
   * Generates keyword suggestions for the product
   * @param {string} title - Product title
   * @param {Array<string>} bullets - Bullet points
   * @returns {Promise<Array<string>>} Keyword suggestions
   */
  async generateKeywords(title, bullets) {
    try {
      const bulletsText = bullets.join('\n');
      const prompt = `Generate 3-5 relevant keyword suggestions for this Amazon product.
      Keywords should be relevant to the product and commonly searched by customers.
      Return each keyword on a separate line.
      
      Product title: "${title}"
      
      Product bullet points:
      ${bulletsText}
      
      Return only the keywords, one per line, nothing else.`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text().trim().split('\n').filter(keyword => keyword.trim() !== '');
    } catch (error) {
      console.error('Error generating keywords:', error.message);
      throw new Error('Failed to generate keywords');
    }
  }

  /**
   * Optimizes all product content
   * @param {Object} productData - Product data containing title, bullets, and description
   * @returns {Promise<Object>} Optimized product content
   */
  async optimizeProductContent(productData) {
    try {
      const [optimizedTitle, optimizedBullets, optimizedDescription, keywords] = await Promise.all([
        this.optimizeTitle(productData.title),
        this.optimizeBullets(productData.bullets),
        this.optimizeDescription(productData.description),
        this.generateKeywords(productData.title, productData.bullets)
      ]);

      return {
        original: {
          title: productData.title,
          bullets: productData.bullets,
          description: productData.description
        },
        optimized: {
          title: optimizedTitle,
          bullets: optimizedBullets,
          description: optimizedDescription,
          keywords: keywords
        }
      };
    } catch (error) {
      console.error('Error optimizing product content:', error.message);
      throw new Error('Failed to optimize product content');
    }
  }
}

module.exports = AIOptimizer;