import { useState } from "react";
import { Heart, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ProductWithSimilarity } from "@shared/schema";

interface ProductCardProps {
  product: ProductWithSimilarity;
  viewMode: 'grid' | 'list';
}

export function ProductCard({ product, viewMode }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const getSimilarityColor = (score: number) => {
    if (score >= 0.9) return "bg-accent text-white";
    if (score >= 0.7) return "bg-secondary text-white";
    return "bg-yellow-500 text-white";
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  if (viewMode === 'list') {
    return (
      <Card className="shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="relative flex-shrink-0">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-24 h-24 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                data-testid={`product-image-${product.id}`}
              />
              <Badge
                className={`absolute -top-2 -left-2 ${getSimilarityColor(product.similarityScore)}`}
                data-testid={`similarity-score-${product.id}`}
              >
                {Math.round(product.similarityScore * 100)}%
              </Badge>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-gray-900 mb-1 truncate" data-testid={`product-name-${product.id}`}>
                {product.name}
              </h4>
              <p className="text-sm text-gray-500 mb-2" data-testid={`product-category-${product.id}`}>
                {product.category}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-gray-900" data-testid={`product-price-${product.id}`}>
                  {formatPrice(product.price)}
                </span>
                <div className="flex items-center gap-2">
                  {product.rating && (
                    <div className="flex items-center">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-gray-600 ml-1" data-testid={`product-rating-${product.id}`}>
                        {product.rating}
                      </span>
                    </div>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleWishlistToggle}
                    data-testid={`button-wishlist-${product.id}`}
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow cursor-pointer group" data-testid={`product-card-${product.id}`}>
      <div className="relative">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-48 object-cover rounded-t-xl group-hover:scale-105 transition-transform duration-300"
          data-testid={`product-image-${product.id}`}
        />
        <Badge
          className={`absolute top-3 left-3 ${getSimilarityColor(product.similarityScore)}`}
          data-testid={`similarity-score-${product.id}`}
        >
          {Math.round(product.similarityScore * 100)}%
        </Badge>
        <Button
          variant="secondary"
          size="sm"
          className="absolute top-3 right-3 w-8 h-8 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={handleWishlistToggle}
          data-testid={`button-wishlist-${product.id}`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
        </Button>
      </div>
      <CardContent className="p-4">
        <h4 className="font-medium text-gray-900 mb-1 line-clamp-2" data-testid={`product-name-${product.id}`}>
          {product.name}
        </h4>
        <p className="text-sm text-gray-500 mb-2" data-testid={`product-category-${product.id}`}>
          {product.category}
        </p>
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold text-gray-900" data-testid={`product-price-${product.id}`}>
            {formatPrice(product.price)}
          </span>
          {product.rating && (
            <div className="flex items-center">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm text-gray-600 ml-1" data-testid={`product-rating-${product.id}`}>
                {product.rating}
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
