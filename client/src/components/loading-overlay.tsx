import { Progress } from "@/components/ui/progress";

interface LoadingOverlayProps {
  isVisible: boolean;
}

export function LoadingOverlay({ isVisible }: LoadingOverlayProps) {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" data-testid="loading-overlay">
      <div className="bg-white rounded-xl p-8 max-w-sm mx-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Processing Image</h3>
          <p className="text-gray-600 text-sm mb-4">Finding similar products...</p>
          <Progress value={65} className="w-full" data-testid="loading-progress" />
        </div>
      </div>
    </div>
  );
}
