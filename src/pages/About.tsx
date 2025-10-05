import { Link } from 'react-router-dom';
import { BookOpen, Home } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <header className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 flex items-center justify-center gap-3">
            <BookOpen className="w-10 h-10 text-indigo-600" />
            About This Visualizer
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            This page explains the purpose, mathematical background, and usage of the Complex Function Visualizer tool.
          </p>
        </header>

        <section className="space-y-8 text-gray-700 leading-relaxed">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <h2 className="text-xl font-semibold mb-3 text-gray-800">Purpose</h2>
            <p>
              The Complex Function Visualizer helps you explore how complex-valued functions behave over a region of the complex plane.
              It computes and displays magnitude and phase information for sampled points, along with the real and imaginary parts.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <h2 className="text-xl font-semibold mb-3 text-gray-800">What Gets Computed?</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><span className="font-medium">Magnitudes:</span> |f(z)| for each sampled complex input.</li>
              <li><span className="font-medium">Phases (Arguments):</span> arg(f(z)) in radians.</li>
              <li><span className="font-medium">Real / Imag Parts:</span> Decomposition f(z) = Re(f) + i·Im(f).</li>
              <li><span className="font-medium">Sampling Grid:</span> A rectangular grid over your chosen real (x) and imaginary (y) ranges.</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <h2 className="text-xl font-semibold mb-3 text-gray-800">How To Use</h2>
            <ol className="list-decimal pl-6 space-y-2">
              <li>Enter a complex function of z (e.g. <code>z^2 + 1</code>, <code>sin(z)</code>, <code>exp(z)</code>).</li>
              <li>Define the real (x) and imaginary (y) ranges and the resolution.</li>
              <li>Click Compute to generate data.</li>
              <li>Inspect the visualizations: magnitude heatmap, phase map, and any plots provided.</li>
            </ol>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <h2 className="text-xl font-semibold mb-3 text-gray-800">Supported Function Syntax</h2>
            <p className="mb-3">You can use common mathematical functions. Examples:</p>
            <pre className="bg-gray-900 text-gray-100 text-sm rounded-md p-4 overflow-auto">
{`z^2
sin(z)
exp(z)
1 / (z - 1)
(z^2 + 1) / (z - i)`}
            </pre>
            <p className="mt-3 text-sm text-gray-600">Note: Division by values that make the denominator zero will produce very large magnitudes or errors.</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <h2 className="text-xl font-semibold mb-3 text-gray-800">Interpretation Tips</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Rapid color changes in the phase map often indicate zeros or poles nearby.</li>
              <li>Very large magnitudes point to poles or numerical instability.</li>
              <li>Symmetry patterns can reveal even/odd or periodic behavior.</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <h2 className="text-xl font-semibold mb-3 text-gray-800">Future Enhancements</h2>
            <p>Potential improvements include contour overlays, interactive point inspection, and animation along paths in the complex plane.</p>
          </div>
        </section>

        <div className="mt-12 flex justify-center">
          <Link to="/" className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-indigo-600 text-white font-medium shadow hover:bg-indigo-500 transition-colors">
            <Home className="w-5 h-5" /> Back to Visualizer
          </Link>
        </div>
      </div>
    </div>
  );
}
