# Complex Function Visualizer

About the use case:
Complex Plane Visualizer is a responsive web app that lets users explore complex-valued functions (like f(z)=z², f(z)=e^{iz}, or custom expressions) by sampling them over a region of the complex plane and turning their behavior into intuitive visuals. The frontend (React + Plotly.js + Tailwind CSS) renders magnitude and phase as layered color maps or vector-style interpretations, helping reveal zeros, poles, growth, and oscillatory structure. A Node.js + Express backend evaluates the function safely and returns structured JSON (magnitudes, phases, real/imag parts), optionally leveraging Math.js for robust complex arithmetic. This setup gives students, researchers, and enthusiasts an interactive sandbox to build intuition about analytic behavior, singularities, and transformation geometry.

Technology used:
Frontend:
•	React 18 (UI library)
•	TypeScript (static typing)
•	Vite (fast dev bundler)
•	Tailwind CSS (utility-first styling)
•	Plotly.js (interactive complex function visualization)
•	react-plotly.js (React wrapper for Plotly)
•	lucide-react (icon set)
Computation & Math:
•	mathjs (parsing and evaluating complex expressions)
Backend:
•	Node.js (runtime)
•	Express (API server)
•	CORS (cross-origin requests support)
Application Communication:
•	REST API (JSON over HTTP between frontend and backend)

How it is different from existing works from internet:
Reference URL/Product	How it is different
Desmos Graphing Calculator (https://www.desmos.com/calculator)	Desmos is primarily a 2D real-valued graphing tool. It cannot directly represent complex-valued functions, nor does it visualize magnitude and phase mappings. My proposed system, however, focuses specifically on complex function visualization, showing both the magnitude (as heatmaps) and phase (as color-coded or vector data) of f(z)f(z)f(z) over the complex plane.
WolframAlpha Complex Function Plotter (https://www.wolframalpha.com)	WolframAlpha can plot complex functions, but it is not interactive or real-time. Users cannot dynamically modify parameters or explore the plane with live rendering. My visualizer enables real-time replotting, allowing users to input custom functions and instantly visualize the transformations in the browser.
ObservableHQ D3 Complex Visualizations (https://observablehq.com)	Observable notebooks provide experimental visualizations but lack a dedicated user interface and structured backend computation. My system separates computation (Node.js) and rendering (React + Plotly), ensuring scalability, modularity, and cleaner user interaction flow.

Functionalities implemented:
These are the application’s features:
1.	Custom Function Input
o	Users can enter any valid mathematical expression in terms of z (e.g., z^2 + 1, exp(z), 1/(z-1)).
o	Supports standard complex operations and functions (exponential, trigonometric, logarithmic, etc.).
o	Includes safe expression parsing and evaluation via math.js.
2.	Domain Configuration
o	Adjustable real (x-axis) and imaginary (y-axis) ranges.
o	Customizable sampling resolution (step size or grid density).
o	Allows fine-grained exploration of localized regions in the complex plane.
3.	Multi-Channel Data Computation
o	Evaluates and outputs multiple components simultaneously:
	Magnitude grid: |f(z)|
	Phase (argument) grid: arg(f(z))
	Real part grid: Re(f)
	Imaginary part grid: Im(f)
o	Produces structured JSON data arrays for efficient rendering.
4.	Interactive Visualization
o	Displays computed data as interactive 2D color plots using Plotly.js.
o	Users can zoom, pan, and hover over regions for detailed point-level information.
o	Dynamically switches between visual modes (e.g., magnitude, phase, real, imaginary).
5.	Error Handling and Validation
o	Detects invalid mathematical expressions or undefined computations (like division by zero).
o	Returns structured API error messages with explanations.
o	Frontend validation ensures safe submission.
6.	Responsive Real-Time Computation
o	Live updates occur upon function or parameter change.
o	Results rendered immediately after backend computation.
