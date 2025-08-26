import { useState } from "react";
import { Search } from "lucide-react";
import { UploadSection } from "@/components/upload-section";
import { FiltersSidebar } from "@/components/filters-sidebar";
import { ProductGrid } from "@/components/product-grid";
import { LoadingOverlay } from "@/components/loading-overlay";
import { useToast } from "@/hooks/use-toast";
import type { SearchFilters } from "@shared/schema";

export default function Home() {
  const [searchId, setSearchId] = useState<string | null>(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({});
  const { toast } = useToast();

  const handleSearchStart = () => {
    setIsLoading(true);
  };

  const handleSearchComplete = (searchId: string, imageUrl: string) => {
    setSearchId(searchId);
    setUploadedImageUrl(imageUrl);
    setIsLoading(false);
  };

  const handleSearchError = (error: string) => {
    setIsLoading(false);
    toast({
      title: "Search Error",
      description: error,
      variant: "destructive",
    });
  };

  const handleFiltersChange = (newFilters: SearchFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Search className="text-primary text-2xl mr-3" />
              <h1 className="text-xl font-semibold text-gray-900">Visual Product Matcher</h1>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="#" className="text-gray-600 hover:text-primary transition-colors">How it works</a>
              <a href="#" className="text-gray-600 hover:text-primary transition-colors">Examples</a>
              <a href="#" className="text-gray-600 hover:text-primary transition-colors">API</a>
            </nav>
            <button className="md:hidden" data-testid="mobile-menu-toggle">
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Upload Section */}
        <UploadSection
          onSearchStart={handleSearchStart}
          onSearchComplete={handleSearchComplete}
          onSearchError={handleSearchError}
        />

        {/* Search Results */}
        {searchId && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mt-8">
            <FiltersSidebar
              searchId={searchId}
              uploadedImageUrl={uploadedImageUrl}
              filters={filters}
              onFiltersChange={handleFiltersChange}
            />
            <ProductGrid searchId={searchId} filters={filters} />
          </div>
        )}
      </main>

      {/* Loading Overlay */}
      <LoadingOverlay isVisible={isLoading} />
    </div>
  );
}
