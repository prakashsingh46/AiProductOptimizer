# Amazon Product Listing Optimizer

A web application that uses AI to optimize Amazon product listings by improving titles, bullet points, and descriptions.

## Features
- Fetch product details using ASIN
- AI-powered optimization of product content
- Store optimization history in a database
- Compare original and optimized versions side-by-side
- View optimization history for each ASIN

## Tech Stack
- **Backend**: Node.js with Express
- **Frontend**: React with Vite
- **Database**: MySQL
- **AI Integration**: Gemini/OpenAI APIs

## Phases of Development

### Phase 1: Product Information Fetching
- Implemented ASIN-based product data fetching from Amazon
- Created backend API endpoints to retrieve product details
- Built frontend interface to display product information

### Phase 2: AI Integration
- Integrated Gemini API for content optimization
- Generate improved titles, bullet points, and descriptions
- Provide keyword suggestions
- Display side-by-side comparison of original and optimized content

### Phase 3: Database Integration
- Store product data and optimization history in MySQL
- Enable retrieval of past optimizations
- Track improvements over time

## Setup Instructions

### Backend Setup
1. Navigate to the `backend` directory
2. Install dependencies: `npm install`
3. Create a `.env` file with necessary configurations (including GEMINI_API_KEY and database credentials)
4. Initialize the database: `npm run db:init`
5. Start the server: `npm start` or `npm run dev`

### Frontend Setup
1. Navigate to the `frontend` directory
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`

## API Endpoints

### GET `/api/product/:asin`
Fetch product details by ASIN

### POST `/api/product`
Fetch product details by ASIN (in request body)

### GET `/api/product/:asin/history`
Get product details with optimization history

### POST `/api/optimize/:asin`
Optimize product content by ASIN

### POST `/api/optimize`
Optimize product content (provide title, bullets, and description in request body)

## Current Progress

All phases are now complete:

Phase 1 (Product Information Fetching):
- ✅ Backend server with Express
- ✅ Amazon product scraping module
- ✅ API endpoints for product data
- ✅ Frontend interface with React
- ✅ ASIN input and product display

Phase 2 (AI Integration):
- ✅ Gemini API integration
- ✅ Optimization routes and modules
- ✅ Frontend optimization interface
- ✅ Side-by-side comparison view

Phase 3 (Database Integration):
- ✅ MySQL database schema design
- ✅ Database connection and configuration
- ✅ Data persistence for products and optimizations
- ✅ Frontend history view

## How to Use

1. Start the backend server: `cd backend && npm start`
2. Start the frontend: `cd frontend && npm run dev`
3. Enter an ASIN in the frontend interface
4. Click "Fetch Product" to retrieve product details
5. Click "Optimize with AI" to generate optimized content
6. Click "View History" to see all previous optimizations for that ASIN

The application will automatically save all product data and optimizations to the database for future reference.