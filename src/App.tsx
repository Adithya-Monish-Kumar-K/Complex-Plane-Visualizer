import { useState } from 'react';
import { FunctionInput, ComputeParams } from './components/FunctionInput';
import { Visualization } from './components/Visualization';
import { AlertCircle, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ComputeResult {
  magnitudes: number[][];
  phases: number[][];
  reValues: number[];
  imValues: number[];
}

function App() {
  const [data, setData] = useState<ComputeResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCompute = async (params: ComputeParams) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:3001/api/compute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to compute function');
      }

      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error computing function:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="border-b border-gray-200 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <nav className="container mx-auto px-4 py-3 flex items-center justify-between max-w-7xl">
          <Link to="/" className="text-lg font-semibold text-gray-800 tracking-tight">
            Complex Function Visualizer
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <Link
              to="/about"
              className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-500 font-medium"
            >
              <Info className="w-4 h-4" /> About
            </Link>
          </div>
        </nav>
      </div>
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
            Complex Function Visualizer
          </h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <FunctionInput onCompute={handleCompute} isLoading={isLoading} />
          </div>

          <div className="lg:col-span-2">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-red-800">Error</p>
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              </div>
            )}
            <Visualization data={data} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
