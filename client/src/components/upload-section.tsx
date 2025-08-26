import { useState, useRef } from "react";
import { Upload, Link as LinkIcon, CloudUpload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface UploadSectionProps {
  onSearchStart: () => void;
  onSearchComplete: (searchId: string, imageUrl: string) => void;
  onSearchError: (error: string) => void;
}

export function UploadSection({ onSearchStart, onSearchComplete, onSearchError }: UploadSectionProps) {
  const [activeTab, setActiveTab] = useState<'file' | 'url'>('file');
  const [imageUrl, setImageUrl] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileUpload = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      onSearchError('Please select a valid image file');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      onSearchError('File size must be less than 10MB');
      return;
    }

    const formData = new FormData();
    formData.append('image', file);

    try {
      onSearchStart();
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      const data = await response.json();
      onSearchComplete(data.searchId, data.imageUrl);
      
      toast({
        title: "Upload successful",
        description: "Finding similar products...",
      });
    } catch (error) {
      onSearchError('Failed to upload image. Please try again.');
    }
  };

  const handleUrlSearch = async () => {
    if (!imageUrl.trim()) {
      onSearchError('Please enter an image URL');
      return;
    }

    try {
      onSearchStart();
      const response = await apiRequest('POST', '/api/search', { imageUrl });
      const data = await response.json();
      
      onSearchComplete(data.searchId, data.imageUrl);
      
      toast({
        title: "Search started",
        description: "Finding similar products...",
      });
    } catch (error) {
      onSearchError('Failed to process image URL. Please check the URL and try again.');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  return (
    <section className="mb-8">
      <Card className="shadow-sm">
        <CardContent className="p-6 lg:p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Find Similar Products</h2>
          <p className="text-gray-600 mb-6">Upload an image or paste a URL to find visually similar products in our database</p>
          
          {/* Upload Methods Tabs */}
          <div className="flex border-b border-gray-200 mb-6">
            <button
              onClick={() => setActiveTab('file')}
              className={`px-4 py-2 border-b-2 font-medium transition-colors ${
                activeTab === 'file'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              data-testid="tab-file-upload"
            >
              <Upload className="w-4 h-4 mr-2 inline" />
              Upload File
            </button>
            <button
              onClick={() => setActiveTab('url')}
              className={`px-4 py-2 border-b-2 font-medium transition-colors ml-6 ${
                activeTab === 'url'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              data-testid="tab-url-input"
            >
              <LinkIcon className="w-4 h-4 mr-2 inline" />
              Image URL
            </button>
          </div>

          {/* File Upload Area */}
          {activeTab === 'file' && (
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                dragOver
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-300 hover:border-primary'
              }`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
              data-testid="file-upload-area"
            >
              <CloudUpload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Drop your image here</h3>
              <p className="text-gray-500 mb-4">or click to browse files</p>
              <Button variant="default" data-testid="button-choose-file">
                Choose File
              </Button>
              <p className="text-sm text-gray-400 mt-2">Supports: JPG, PNG, WebP (max 10MB)</p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
                data-testid="input-file"
              />
            </div>
          )}

          {/* URL Input */}
          {activeTab === 'url' && (
            <div className="flex gap-4">
              <Input
                type="url"
                placeholder="https://example.com/image.jpg"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="flex-1"
                data-testid="input-image-url"
              />
              <Button onClick={handleUrlSearch} data-testid="button-search-url">
                Search
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
