import express from 'express';
import cors from 'cors';
import { create, all } from 'mathjs';

const math = create(all);
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.post('/api/compute', (req, res) => {
  try {
    const { functionStr, reMin, reMax, imMin, imMax, gridSize } = req.body;

    if (!functionStr) {
      return res.status(400).json({ error: 'Function string is required' });
    }

    const reStep = (reMax - reMin) / (gridSize - 1);
    const imStep = (imMax - imMin) / (gridSize - 1);

    const magnitudes = [];
    const phases = [];
    const reValues = [];
    const imValues = [];

    for (let i = 0; i < gridSize; i++) {
      const im = imMin + i * imStep;
      imValues.push(im);

      const magRow = [];
      const phaseRow = [];

      for (let j = 0; j < gridSize; j++) {
        const re = reMin + j * reStep;

        if (i === 0) {
          reValues.push(re);
        }

        try {
          const z = math.complex(re, im);
          const scope = { z, i: math.complex(0, 1), e: Math.E, pi: Math.PI };

          const result = math.evaluate(functionStr, scope);

          if (typeof result === 'number') {
            magRow.push(Math.abs(result));
            phaseRow.push(result >= 0 ? 0 : Math.PI);
          } else if (result.re !== undefined && result.im !== undefined) {
            const magnitude = Math.sqrt(result.re * result.re + result.im * result.im);
            const phase = Math.atan2(result.im, result.re);
            magRow.push(magnitude);
            phaseRow.push(phase);
          } else {
            magRow.push(0);
            phaseRow.push(0);
          }
        } catch (err) {
          magRow.push(0);
          phaseRow.push(0);
        }
      }

      magnitudes.push(magRow);
      phases.push(phaseRow);
    }

    res.json({
      magnitudes,
      phases,
      reValues,
      imValues
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
