import { useState } from 'react';
import Plot from 'react-plotly.js';
import { TrendingUp, Navigation } from 'lucide-react';

interface VisualizationProps {
  data: {
    magnitudes: number[][];
    phases: number[][];
    reValues: number[];
    imValues: number[];
  } | null;
}

type VisualizationMode = 'magnitude' | 'phase' | 'combined';

export function Visualization({ data }: VisualizationProps) {
  const [mode, setMode] = useState<VisualizationMode>('magnitude');

  if (!data) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-12 flex flex-col items-center justify-center text-gray-400 h-[600px]">
        <TrendingUp className="w-16 h-16 mb-4" />
        <p className="text-lg">Enter a function and click Visualize to see results</p>
      </div>
    );
  }

  const { magnitudes, phases, reValues, imValues } = data;

  const getMagnitudePlot = () => ({
    z: magnitudes,
    x: reValues,
    y: imValues,
    type: 'heatmap' as const,
    colorscale: 'Viridis',
    colorbar: {
      title: '|f(z)|',
      titleside: 'right',
    },
    hovertemplate: 'Re: %{x:.3f}<br>Im: %{y:.3f}<br>Magnitude: %{z:.3f}<extra></extra>',
  });

  const getPhasePlot = () => ({
    z: phases,
    x: reValues,
    y: imValues,
    type: 'heatmap' as const,
    colorscale: 'HSV',
    colorbar: {
      title: 'arg(f(z))',
      titleside: 'right',
      tickvals: [-Math.PI, -Math.PI / 2, 0, Math.PI / 2, Math.PI],
      ticktext: ['-π', '-π/2', '0', 'π/2', 'π'],
    },
    hovertemplate: 'Re: %{x:.3f}<br>Im: %{y:.3f}<br>Phase: %{z:.3f}<extra></extra>',
  });

  const getCombinedPlot = () => {
    const combined = magnitudes.map((row, i) =>
      row.map((mag, j) => {
        const phase = phases[i][j];
        const normalizedPhase = (phase + Math.PI) / (2 * Math.PI);
        return Math.log(mag + 1) * normalizedPhase;
      })
    );

    return {
      z: combined,
      x: reValues,
      y: imValues,
      type: 'heatmap' as const,
      colorscale: 'Portland',
      colorbar: {
        title: 'Combined',
        titleside: 'right',
      },
      hovertemplate: 'Re: %{x:.3f}<br>Im: %{y:.3f}<extra></extra>',
    };
  };

  const plotData = mode === 'magnitude'
    ? [getMagnitudePlot()]
    : mode === 'phase'
    ? [getPhasePlot()]
    : [getCombinedPlot()];

  const layout = {
    title: {
      text: mode === 'magnitude'
        ? 'Magnitude |f(z)|'
        : mode === 'phase'
        ? 'Phase arg(f(z))'
        : 'Combined Visualization',
      font: { size: 18 },
    },
    xaxis: {
      title: 'Real Axis',
      showgrid: true,
      zeroline: true,
    },
    yaxis: {
      title: 'Imaginary Axis',
      showgrid: true,
      zeroline: true,
    },
    autosize: true,
    margin: { l: 60, r: 80, t: 60, b: 60 },
  };

  const config = {
    responsive: true,
    displayModeBar: true,
    displaylogo: false,
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <Navigation className="w-5 h-5" />
          Visualization
        </h3>
        <div className="flex gap-2">
          <button
            onClick={() => setMode('magnitude')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              mode === 'magnitude'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Magnitude
          </button>
          <button
            onClick={() => setMode('phase')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              mode === 'phase'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Phase
          </button>
          <button
            onClick={() => setMode('combined')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              mode === 'combined'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Combined
          </button>
        </div>
      </div>

      <div className="w-full overflow-hidden rounded-lg border border-gray-200">
        <Plot
          data={plotData}
          layout={layout}
          config={config}
          style={{ width: '100%', height: '600px' }}
          useResizeHandler={true}
        />
      </div>

      <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
        <p className="font-semibold mb-2">Understanding the visualization:</p>
        <ul className="list-disc list-inside space-y-1">
          <li><strong>Magnitude:</strong> Shows |f(z)| - the absolute value of the complex output</li>
          <li><strong>Phase:</strong> Shows arg(f(z)) - the angle of the complex output in radians</li>
          <li><strong>Combined:</strong> Blends magnitude and phase for a comprehensive view</li>
        </ul>
      </div>
    </div>
  );
}
