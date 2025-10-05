import { useState } from 'react';
import { Calculator, HelpCircle } from 'lucide-react';

interface FunctionInputProps {
  onCompute: (params: ComputeParams) => void;
  isLoading: boolean;
}

export interface ComputeParams {
  functionStr: string;
  reMin: number;
  reMax: number;
  imMin: number;
  imMax: number;
  gridSize: number;
}

export function FunctionInput({ onCompute, isLoading }: FunctionInputProps) {
  const [functionStr, setFunctionStr] = useState('z^2');
  const [reMin, setReMin] = useState(-2);
  const [reMax, setReMax] = useState(2);
  const [imMin, setImMin] = useState(-2);
  const [imMax, setImMax] = useState(2);
  const [gridSize, setGridSize] = useState(50);
  const [showHelp, setShowHelp] = useState(false);

  const handleCompute = () => {
    onCompute({
      functionStr,
      reMin,
      reMax,
      imMin,
      imMax,
      gridSize,
    });
  };

  const presetFunctions = [
    { label: 'z²', value: 'z^2' },
    { label: 'e^(iz)', value: 'e^(i*z)' },
    { label: 'sin(z)', value: 'sin(z)' },
    { label: '1/z', value: '1/z' },
    { label: 'z³ - 1', value: 'z^3 - 1' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Calculator className="w-6 h-6" />
          Complex Function Visualizer
        </h2>
        <button
          onClick={() => setShowHelp(!showHelp)}
          className="text-gray-500 hover:text-gray-700 transition-colors"
        >
          <HelpCircle className="w-5 h-5" />
        </button>
      </div>

      {showHelp && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-gray-700">
          <p className="font-semibold mb-2">Usage:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Use <code className="bg-blue-100 px-1 rounded">z</code> for the complex variable</li>
            <li>Use <code className="bg-blue-100 px-1 rounded">i</code> for the imaginary unit</li>
            <li>Supported: +, -, *, /, ^, sin, cos, exp, log, sqrt</li>
            <li>Example: <code className="bg-blue-100 px-1 rounded">e^(i*z)</code>, <code className="bg-blue-100 px-1 rounded">z^2 + 1</code></li>
          </ul>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Function f(z)
        </label>
        <input
          type="text"
          value={functionStr}
          onChange={(e) => setFunctionStr(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="e.g., z^2, e^(i*z), sin(z)"
        />
        <div className="flex flex-wrap gap-2 mt-2">
          {presetFunctions.map((preset) => (
            <button
              key={preset.value}
              onClick={() => setFunctionStr(preset.value)}
              className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Real Axis Range
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              value={reMin}
              onChange={(e) => setReMin(parseFloat(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              step="0.5"
            />
            <span className="flex items-center text-gray-500">to</span>
            <input
              type="number"
              value={reMax}
              onChange={(e) => setReMax(parseFloat(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              step="0.5"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Imaginary Axis Range
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              value={imMin}
              onChange={(e) => setImMin(parseFloat(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              step="0.5"
            />
            <span className="flex items-center text-gray-500">to</span>
            <input
              type="number"
              value={imMax}
              onChange={(e) => setImMax(parseFloat(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              step="0.5"
            />
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Grid Size: {gridSize}x{gridSize}
        </label>
        <input
          type="range"
          min="20"
          max="100"
          value={gridSize}
          onChange={(e) => setGridSize(parseInt(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>Faster</span>
          <span>More Detail</span>
        </div>
      </div>

      <button
        onClick={handleCompute}
        disabled={isLoading}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Computing...
          </>
        ) : (
          <>
            <Calculator className="w-5 h-5" />
            Visualize
          </>
        )}
      </button>
    </div>
  );
}
