import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ConnectionErrorProps {
  onRetry: () => void;
}

const ConnectionError: React.FC<ConnectionErrorProps> = ({ onRetry }) => {
  const handleRetryClick = () => {
    if (onRetry) {
      onRetry();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] text-white p-6">
      <div className="bg-red-500/10 p-6 rounded-full mb-6">
        <AlertTriangle className="w-16 h-16 text-red-500" />
      </div>

      <h2 className="text-2xl md:text-3xl font-bold mb-3 text-center">
        Connection Failed
      </h2>

      <p className="text-gray-300 text-center max-w-md mb-8">
        We couldn't retrieve the weather data. Please check your internet connection and try again.
      </p>

      <button
        onClick={handleRetryClick}
        className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors font-medium"
      >
        <RefreshCw className="w-5 h-5" />
        Try Again
      </button>
    </div>
  );
};

export default ConnectionError;
