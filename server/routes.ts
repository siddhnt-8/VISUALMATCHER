import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSearchSchema, type SearchFilters } from "@shared/schema";
import multer from "multer";
import { z } from "zod";

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Mock AI similarity function - in production, this would use Google Vision API or similar
function calculateSimilarity(uploadedImageUrl: string, productImageUrl: string): number {
  // This is a mock implementation
  // In production, you would use AI services to analyze image similarity
  const hash1 = uploadedImageUrl.length % 100;
  const hash2 = productImageUrl.length % 100;
  const baseSimilarity = Math.max(0.5, 1 - Math.abs(hash1 - hash2) / 100);
  // Add some randomness to make it more realistic
  return Math.min(0.95, baseSimilarity + (Math.random() * 0.3 - 0.15));
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all products
  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getAllProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  // Upload image file
  app.post("/api/upload", upload.single('image'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No image file provided" });
      }

      // In production, you would upload to cloud storage and get a URL
      // For now, we'll use a placeholder URL
      const imageUrl = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
      
      const search = await storage.createSearch({ imageUrl });
      
      res.json({ 
        searchId: search.id,
        imageUrl: search.imageUrl 
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to process image upload" });
    }
  });

  // Search by image URL
  app.post("/api/search", async (req, res) => {
    try {
      const { imageUrl } = insertSearchSchema.parse(req.body);
      
      const search = await storage.createSearch({ imageUrl });
      
      res.json({ 
        searchId: search.id,
        imageUrl: search.imageUrl 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid request data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create search" });
    }
  });

  // Get search results with similarity scoring
  app.get("/api/search/:searchId/results", async (req, res) => {
    try {
      const { searchId } = req.params;
      const search = await storage.getSearch(searchId);
      
      if (!search) {
        return res.status(404).json({ error: "Search not found" });
      }

      // Get all products to compare against
      const allProducts = await storage.getAllProducts();
      
      // Calculate similarity for each product and create search results
      for (const product of allProducts) {
        const similarityScore = calculateSimilarity(search.imageUrl, product.imageUrl);
        
        if (similarityScore > 0.5) { // Only include products with decent similarity
          await storage.createSearchResult({
            searchId,
            productId: product.id,
            similarityScore
          });
        }
      }

      // Parse filters from query params
      const filters: SearchFilters = {};
      if (req.query.minSimilarity) filters.minSimilarity = parseFloat(req.query.minSimilarity as string);
      if (req.query.maxSimilarity) filters.maxSimilarity = parseFloat(req.query.maxSimilarity as string);
      if (req.query.categories) filters.categories = (req.query.categories as string).split(',');
      if (req.query.minPrice) filters.minPrice = parseFloat(req.query.minPrice as string);
      if (req.query.maxPrice) filters.maxPrice = parseFloat(req.query.maxPrice as string);

      const results = await storage.getSearchResults(searchId, filters);
      
      res.json({
        search,
        results,
        totalCount: results.length
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to get search results" });
    }
  });

  // Get categories and their counts
  app.get("/api/categories", async (req, res) => {
    try {
      const products = await storage.getAllProducts();
      const categoryCount: Record<string, number> = {};
      
      products.forEach(product => {
        categoryCount[product.category] = (categoryCount[product.category] || 0) + 1;
      });

      const categories = Object.entries(categoryCount).map(([name, count]) => ({
        name,
        count
      }));

      res.json(categories);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch categories" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
