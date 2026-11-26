import React, { useState } from 'react';
import { DiagramId } from '../types/mathBook';
import { InlineMath } from './MathRenderer';

interface InteractiveDiagramProps {
  diagramId: DiagramId;
}

export const InteractiveDiagram: React.FC<InteractiveDiagramProps> = ({ diagramId }) => {
  switch (diagramId) {
    case 'tvi-bijection':
      return <TviBijectionDiagram />;
    case 'suite-recurrente':
      return <SuiteRecurrenteDiagram />;
    case 'complexes-plane':
      return <ComplexPlaneDiagram />;
    case 'integrale-riemann':
      return <RiemannIntegralDiagram />;
    case 'coniques-excentricite':
      return <ConicEccentricityDiagram />;
    case 'stat-regression':
      return <StatRegressionDiagram />;
    default:
      return null;
  }
};

const TviBijectionDiagram: React.FC = () => {
  const [k, setK] = useState<number>(1.2);
  // Function f(x) = 0.25*x^3 + 0.4*x on [-2, 2.2] -> strictly increasing bijection onto [-2.8, 3.54]
  const f = (x: number) => 0.25 * x * x * x + 0.4 * x;
  // Find root of f(x) = k via bisection
  let lo = -2.2, hi = 2.4;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (f(mid) < k) lo = mid;
    else hi = mid;
  }
  const alpha = (lo + hi) / 2;

  const toSvgX = (x: number) => 170 + x * 52;
  const toSvgY = (y: number) => 150 - y * 36;

  const points: string[] = [];
  for (let x = -2.1; x <= 2.15; x += 0.05) {
    points.push(`${toSvgX(x).toFixed(1)},${toSvgY(f(x)).toFixed(1)}`);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border border-stone-200 bg-white rounded-lg p-5">
      <div className="lg:col-span-7">
        <svg viewBox="0 0 340 280" className="w-full h-auto bg-[#FBF9F5] border border-stone-200 rounded">
          {/* Grid */}
          <line x1="20" y1="150" x2="320" y2="150" stroke="#A8A29E" strokeWidth="1" />
          <line x1="170" y1="15" x2="170" y2="265" stroke="#A8A29E" strokeWidth="1" />
          <text x="312" y="144" fontSize="10" fill="#57534E">x</text>
          <text x="176" y="25" fontSize="10" fill="#57534E">y</text>

          {/* Interval [a, b] = [-1.5, 2] */}
          <line x1={toSvgX(-1.5)} y1="150" x2={toSvgX(-1.5)} y2={toSvgY(f(-1.5))} stroke="#D6CEBE" strokeDasharray="3 3" />
          <line x1={toSvgX(2)} y1="150" x2={toSvgX(2)} y2={toSvgY(f(2))} stroke="#D6CEBE" strokeDasharray="3 3" />
          <text x={toSvgX(-1.5) - 6} y="164" fontSize="10" fill="#57534E">a</text>
          <text x={toSvgX(2) - 4} y="164" fontSize="10" fill="#57534E">b</text>

          {/* Curve */}
          <polyline fill="none" stroke="#1E3A8A" strokeWidth="2.4" points={points.join(' ')} />

          {/* Line y = k */}
          <line x1="25" y1={toSvgY(k)} x2="315" y2={toSvgY(k)} stroke="#9A3412" strokeWidth="1.5" strokeDasharray="5 3" />
          <text x="28" y={toSvgY(k) - 6} fontSize="10" fill="#9A3412" fontWeight="600">y = k ({k.toFixed(2)})</text>

          {/* Intersection alpha */}
          <line x1={toSvgX(alpha)} y1={toSvgY(k)} x2={toSvgX(alpha)} y2="150" stroke="#14532D" strokeWidth="1.4" strokeDasharray="3 2" />
          <circle cx={toSvgX(alpha)} cy={toSvgY(k)} r="4.5" fill="#9A3412" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx={toSvgX(alpha)} cy="150" r="3" fill="#14532D" />
          <text x={toSvgX(alpha) + 5} y="164" fontSize="10" fill="#14532D" fontWeight="600">α = {alpha.toFixed(2)}</text>
        </svg>
      </div>
      <div className="lg:col-span-5 space-y-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-stone-500 font-medium">Simulation interactive</p>
          <h5 className="font-serif text-xl font-semibold text-stone-900">Théorème de la bijection (TVI strict)</h5>
          <p className="text-sm text-stone-600 mt-1">
            <InlineMath content="La fonction $f(x) = 0{,}25x^3 + 0{,}4x$ est continue et strictement croissante sur $[-1{,}5\,;\,2]$. Faites varier la valeur cible $k \in [f(a)\,;\,f(b)]$." />
          </p>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono tabular-nums text-stone-700">
            <label htmlFor="tvi-k-slider">Paramètre k</label>
            <span>k = {k.toFixed(2)}</span>
          </div>
          <input
            id="tvi-k-slider"
            type="range"
            min={-1.4}
            max={2.7}
            step={0.05}
            value={k}
            onChange={(e) => setK(parseFloat(e.target.value))}
            className="w-full accent-[#1E3A8A]"
          />
        </div>
        <div className="border-t border-stone-200 pt-3 text-xs space-y-1 font-mono tabular-nums text-stone-700">
          <div>f(-1,5) = {f(-1.5).toFixed(2)} · f(2) = {f(2).toFixed(2)}</div>
          <div className="text-[#14532D] font-semibold">Antécédent unique : α ≈ {alpha.toFixed(3)}</div>
        </div>
      </div>
    </div>
  );
};

const SuiteRecurrenteDiagram: React.FC = () => {
  const [u0, setU0] = useState<number>(0.4);
  // f(x) = sqrt(x + 2) -> fixed point alpha = 2
  const f = (x: number) => Math.sqrt(x + 2);
  const terms: number[] = [u0];
  for (let i = 0; i < 6; i++) {
    terms.push(f(terms[terms.length - 1]));
  }

  const toSvgX = (x: number) => 35 + x * 75;
  const toSvgY = (y: number) => 245 - y * 68;

  const curvePts: string[] = [];
  for (let x = 0; x <= 3.6; x += 0.05) {
    curvePts.push(`${toSvgX(x).toFixed(1)},${toSvgY(f(x)).toFixed(1)}`);
  }

  // Build cobweb polyline
  const cobweb: string[] = [`${toSvgX(u0).toFixed(1)},${toSvgY(0).toFixed(1)}`];
  for (let i = 0; i < 5; i++) {
    const un = terms[i];
    const un1 = terms[i + 1];
    cobweb.push(`${toSvgX(un).toFixed(1)},${toSvgY(un1).toFixed(1)}`);
    cobweb.push(`${toSvgX(un1).toFixed(1)},${toSvgY(un1).toFixed(1)}`);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border border-stone-200 bg-white rounded-lg p-5">
      <div className="lg:col-span-7">
        <svg viewBox="0 0 340 270" className="w-full h-auto bg-[#FBF9F5] border border-stone-200 rounded">
          <line x1="20" y1="245" x2="325" y2="245" stroke="#A8A29E" strokeWidth="1" />
          <line x1="35" y1="15" x2="35" y2="260" stroke="#A8A29E" strokeWidth="1" />
          {/* y = x */}
          <line x1={toSvgX(0)} y1={toSvgY(0)} x2={toSvgX(3.2)} y2={toSvgY(3.2)} stroke="#78716C" strokeWidth="1.3" strokeDasharray="4 3" />
          {/* y = sqrt(x+2) */}
          <polyline fill="none" stroke="#1E3A8A" strokeWidth="2.3" points={curvePts.join(' ')} />
          {/* Cobweb */}
          <polyline fill="none" stroke="#9A3412" strokeWidth="1.5" points={cobweb.join(' ')} />
          {/* Fixed point (2,2) */}
          <circle cx={toSvgX(2)} cy={toSvgY(2)} r="4" fill="#14532D" />
          <text x={toSvgX(2) + 6} y={toSvgY(2) - 5} fontSize="10" fill="#14532D" fontWeight="600">ℓ = 2</text>
          <text x={toSvgX(u0) - 5} y="258" fontSize="10" fill="#9A3412" fontWeight="600">u₀</text>
        </svg>
      </div>
      <div className="lg:col-span-5 space-y-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-stone-500 font-medium">Construction en escalier</p>
          <h5 className="font-serif text-xl font-semibold text-stone-900">Suite récurrente uₙ₊₁ = √(uₙ + 2)</h5>
          <p className="text-sm text-stone-600 mt-1">
            Modifiez le terme initial u₀ pour observer la convergence monotone vers le point fixe ℓ = 2 (intersection avec la droite y = x).
          </p>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono tabular-nums text-stone-700">
            <label htmlFor="suite-u0-slider">Terme initial u₀</label>
            <span>u₀ = {u0.toFixed(2)}</span>
          </div>
          <input
            id="suite-u0-slider"
            type="range"
            min={0.1}
            max={3.4}
            step={0.1}
            value={u0}
            onChange={(e) => setU0(parseFloat(e.target.value))}
            className="w-full accent-[#1E3A8A]"
          />
        </div>
        <div className="border-t border-stone-200 pt-3 text-xs font-mono tabular-nums space-y-1 text-stone-700">
          <div>u₁ = {terms[1].toFixed(3)} · u₂ = {terms[2].toFixed(3)}</div>
          <div>u₃ = {terms[3].toFixed(3)} · u₄ = {terms[4].toFixed(3)}</div>
          <div className="text-[#14532D] font-semibold">
            {u0 < 2 ? 'Suite croissante majorée par 2' : u0 > 2 ? 'Suite décroissante minorée par 2' : 'Suite constante égale à 2'}
          </div>
        </div>
      </div>
    </div>
  );
};

const ComplexPlaneDiagram: React.FC = () => {
  const [r, setR] = useState<number>(1.3);
  const [thetaDeg, setThetaDeg] = useState<number>(40);
  const alphaDeg = 60;

  const rad = (thetaDeg * Math.PI) / 180;
  const rotRad = ((thetaDeg + alphaDeg) * Math.PI) / 180;
  const scale = 65;
  const cx = 170;
  const cy = 140;

  const zx = cx + r * Math.cos(rad) * scale;
  const zy = cy - r * Math.sin(rad) * scale;
  const zBarX = zx;
  const zBarY = cy + r * Math.sin(rad) * scale;
  const zRotX = cx + r * Math.cos(rotRad) * scale;
  const zRotY = cy - r * Math.sin(rotRad) * scale;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border border-stone-200 bg-white rounded-lg p-5">
      <div className="lg:col-span-7">
        <svg viewBox="0 0 340 280" className="w-full h-auto bg-[#FBF9F5] border border-stone-200 rounded">
          <circle cx={cx} cy={cy} r={scale} fill="none" stroke="#E4DFD5" strokeWidth="1" />
          <circle cx={cx} cy={cy} r={r * scale} fill="none" stroke="#D6CEBE" strokeDasharray="3 3" />
          <line x1="20" y1={cy} x2="320" y2={cy} stroke="#A8A29E" strokeWidth="1" />
          <line x1={cx} y1="15" x2={cx} y2="265" stroke="#A8A29E" strokeWidth="1" />
          <text x="305" y={cy - 6} fontSize="10" fill="#57534E">Re(z)</text>
          <text x={cx + 6} y="25" fontSize="10" fill="#57534E">Im(z)</text>

          {/* Vector z */}
          <line x1={cx} y1={cy} x2={zx} y2={zy} stroke="#1E3A8A" strokeWidth="2.2" />
          <circle cx={zx} cy={zy} r="4.5" fill="#1E3A8A" />
          <text x={zx + 7} y={zy - 4} fontSize="10" fill="#1E3A8A" fontWeight="600">M(z)</text>

          {/* Conjugate */}
          <line x1={cx} y1={cy} x2={zBarX} y2={zBarY} stroke="#78716C" strokeWidth="1.4" strokeDasharray="4 3" />
          <circle cx={zBarX} cy={zBarY} r="3.5" fill="#78716C" />
          <text x={zBarX + 7} y={zBarY + 10} fontSize="10" fill="#57534E">M̄(z̄)</text>

          {/* Rotated z' = e^(i pi/3) z */}
          <line x1={cx} y1={cy} x2={zRotX} y2={zRotY} stroke="#9A3412" strokeWidth="2" />
          <circle cx={zRotX} cy={zRotY} r="4" fill="#9A3412" />
          <text x={zRotX + 7} y={zRotY - 4} fontSize="10" fill="#9A3412" fontWeight="600">M'(e^(iπ/3)z)</text>
        </svg>
      </div>
      <div className="lg:col-span-5 space-y-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-stone-500 font-medium">Plan complexe</p>
          <h5 className="font-serif text-xl font-semibold text-stone-900">Module, argument, conjugué et rotation</h5>
          <p className="text-sm text-stone-600 mt-1">
            Visualisez z = r e^(iθ), son conjugué symétrique par rapport à l'axe réel, et son image par la rotation de centre O et d'angle π/3.
          </p>
        </div>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono tabular-nums text-stone-700 mb-1">
              <label htmlFor="cx-r">Module r = |z|</label>
              <span>{r.toFixed(2)}</span>
            </div>
            <input id="cx-r" type="range" min={0.5} max={1.8} step={0.05} value={r} onChange={(e) => setR(parseFloat(e.target.value))} className="w-full accent-[#1E3A8A]" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-mono tabular-nums text-stone-700 mb-1">
              <label htmlFor="cx-theta">Argument θ</label>
              <span>{thetaDeg}°</span>
            </div>
            <input id="cx-theta" type="range" min={0} max={180} step={5} value={thetaDeg} onChange={(e) => setThetaDeg(parseInt(e.target.value, 10))} className="w-full accent-[#9A3412]" />
          </div>
        </div>
        <div className="border-t border-stone-200 pt-3 text-xs font-mono tabular-nums text-stone-700 space-y-1">
          <div>z ≈ {(r * Math.cos(rad)).toFixed(2)} + {(r * Math.sin(rad)).toFixed(2)}i</div>
          <div>|z'| = |z| = {r.toFixed(2)} · arg(z') ≡ {thetaDeg + alphaDeg}° [360°]</div>
        </div>
      </div>
    </div>
  );
};

const RiemannIntegralDiagram: React.FC = () => {
  const [n, setN] = useState<number>(6);
  // f(x) = 0.35*x^2 + 0.6 on [0, 2.5]
  const f = (x: number) => 0.35 * x * x + 0.6;
  const a = 0.2, b = 2.4;
  const exact = ((0.35 / 3) * (b ** 3 - a ** 3)) + 0.6 * (b - a);
  const dx = (b - a) / n;

  let leftSum = 0;
  const rects: { x: number; y: number; w: number; h: number }[] = [];
  const toSvgX = (x: number) => 30 + x * 105;
  const toSvgY = (y: number) => 240 - y * 70;

  for (let i = 0; i < n; i++) {
    const xi = a + i * dx;
    const hVal = f(xi);
    leftSum += hVal * dx;
    rects.push({
      x: toSvgX(xi),
      y: toSvgY(hVal),
      w: dx * 105,
      h: hVal * 70,
    });
  }

  const curvePts: string[] = [];
  for (let x = 0; x <= 2.6; x += 0.05) {
    curvePts.push(`${toSvgX(x).toFixed(1)},${toSvgY(f(x)).toFixed(1)}`);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border border-stone-200 bg-white rounded-lg p-5">
      <div className="lg:col-span-7">
        <svg viewBox="0 0 340 270" className="w-full h-auto bg-[#FBF9F5] border border-stone-200 rounded">
          <line x1="20" y1="240" x2="320" y2="240" stroke="#A8A29E" strokeWidth="1" />
          <line x1="30" y1="15" x2="30" y2="255" stroke="#A8A29E" strokeWidth="1" />
          {rects.map((rect, idx) => (
            <rect
              key={idx}
              x={rect.x}
              y={rect.y}
              width={rect.w}
              height={rect.h}
              fill="rgba(30, 58, 138, 0.14)"
              stroke="#1E3A8A"
              strokeWidth="1"
            />
          ))}
          <polyline fill="none" stroke="#9A3412" strokeWidth="2.4" points={curvePts.join(' ')} />
          <text x={toSvgX(a) - 3} y="255" fontSize="10" fill="#57534E">a</text>
          <text x={toSvgX(b) - 3} y="255" fontSize="10" fill="#57534E">b</text>
        </svg>
      </div>
      <div className="lg:col-span-5 space-y-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-stone-500 font-medium">Aire sous la courbe</p>
          <h5 className="font-serif text-xl font-semibold text-stone-900">Sommes de Riemann et intégrale définie</h5>
          <p className="text-sm text-stone-600 mt-1">
            Augmentez le nombre de subdivisions n sur [0,2 ; 2,4] pour observer la convergence des rectangles vers l'intégrale exacte.
          </p>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono tabular-nums text-stone-700">
            <label htmlFor="riemann-n">Subdivisions n</label>
            <span>n = {n}</span>
          </div>
          <input id="riemann-n" type="range" min={2} max={32} step={1} value={n} onChange={(e) => setN(parseInt(e.target.value, 10))} className="w-full accent-[#1E3A8A]" />
        </div>
        <div className="border-t border-stone-200 pt-3 text-xs font-mono tabular-nums space-y-1 text-stone-700">
          <div>Somme Sₙ (à gauche) ≈ {leftSum.toFixed(4)}</div>
          <div className="text-[#14532D] font-semibold">Intégrale exacte ∫ f(x)dx = {exact.toFixed(4)}</div>
        </div>
      </div>
    </div>
  );
};

const ConicEccentricityDiagram: React.FC = () => {
  const [e, setE] = useState<number>(0.65);
  // Polar equation centered at focus F(0,0), directrix x = -d (d = 1.6): r(theta) = (e*d) / (1 - e*cos(theta))
  const d = 1.4;
  const cx = 190;
  const cy = 140;
  const scale = 38;

  const segments: string[][] = [[]];
  for (let deg = 0; deg <= 360; deg += 2) {
    const th = (deg * Math.PI) / 180;
    const denom = 1 - e * Math.cos(th);
    if (Math.abs(denom) > 0.12) {
      const r = (e * d) / denom;
      if (Math.abs(r) < 6) {
        const px = cx + r * Math.cos(th) * scale;
        const py = cy - r * Math.sin(th) * scale;
        if (px > 10 && px < 330 && py > 10 && py < 270) {
          segments[segments.length - 1].push(`${px.toFixed(1)},${py.toFixed(1)}`);
          continue;
        }
      }
    }
    if (segments[segments.length - 1].length > 0) {
      segments.push([]);
    }
  }

  const nature = e < 0.99 ? 'Ellipse (0 < e < 1)' : Math.abs(e - 1) <= 0.02 ? 'Parabole (e = 1)' : 'Hyperbole (e > 1)';
  const dirX = cx - d * scale;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border border-stone-200 bg-white rounded-lg p-5">
      <div className="lg:col-span-7">
        <svg viewBox="0 0 340 280" className="w-full h-auto bg-[#FBF9F5] border border-stone-200 rounded">
          <line x1="15" y1={cy} x2="325" y2={cy} stroke="#A8A29E" strokeWidth="1" />
          <line x1={dirX} y1="15" x2={dirX} y2="265" stroke="#9A3412" strokeWidth="1.5" strokeDasharray="5 3" />
          <text x={dirX - 18} y="28" fontSize="10" fill="#9A3412" fontWeight="600">D</text>

          {segments.map((pts, idx) =>
            pts.length > 1 ? <polyline key={idx} fill="none" stroke="#1E3A8A" strokeWidth="2.2" points={pts.join(' ')} /> : null
          )}

          <circle cx={cx} cy={cy} r="4" fill="#14532D" />
          <text x={cx + 6} y={cy - 6} fontSize="10" fill="#14532D" fontWeight="600">F (Foyer)</text>
        </svg>
      </div>
      <div className="lg:col-span-5 space-y-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-stone-500 font-medium">Section Mathématiques</p>
          <h5 className="font-serif text-xl font-semibold text-stone-900">Conique définie par foyer, directrice et excentricité</h5>
          <p className="text-sm text-stone-600 mt-1">
            Ensemble des points M tels que MF = e · d(M, D). Faites varier l'excentricité e pour observer la transition Ellipse → Parabole → Hyperbole.
          </p>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono tabular-nums text-stone-700">
            <label htmlFor="conic-e">Excentricité e</label>
            <span>e = {e.toFixed(2)}</span>
          </div>
          <input id="conic-e" type="range" min={0.3} max={1.7} step={0.05} value={e} onChange={(eVal) => setE(parseFloat(eVal.target.value))} className="w-full accent-[#1E3A8A]" />
        </div>
        <div className="border-t border-stone-200 pt-3 text-xs font-mono tabular-nums text-stone-700">
          <div className="text-[#1E3A8A] font-semibold">Nature : {nature}</div>
        </div>
      </div>
    </div>
  );
};

const StatRegressionDiagram: React.FC = () => {
  const [slopeOffset, setSlopeOffset] = useState<number>(0);
  const pts = [
    { x: 1, y: 2.1 },
    { x: 2, y: 2.9 },
    { x: 3, y: 4.1 },
    { x: 4, y: 4.8 },
    { x: 5, y: 6.2 },
    { x: 6, y: 6.9 },
  ];
  const n = pts.length;
  const meanX = pts.reduce((s, p) => s + p.x, 0) / n;
  const meanY = pts.reduce((s, p) => s + p.y, 0) / n;
  const cov = pts.reduce((s, p) => s + (p.x - meanX) * (p.y - meanY), 0) / n;
  const varX = pts.reduce((s, p) => s + (p.x - meanX) ** 2, 0) / n;
  const bestA = cov / varX;
  const a = bestA + slopeOffset;
  const b = meanY - a * meanX;
  const sse = pts.reduce((s, p) => s + (p.y - (a * p.x + b)) ** 2, 0);

  const toSvgX = (x: number) => 40 + x * 42;
  const toSvgY = (y: number) => 245 - y * 28;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border border-stone-200 bg-white rounded-lg p-5">
      <div className="lg:col-span-7">
        <svg viewBox="0 0 340 270" className="w-full h-auto bg-[#FBF9F5] border border-stone-200 rounded">
          <line x1="25" y1="245" x2="320" y2="245" stroke="#A8A29E" strokeWidth="1" />
          <line x1="40" y1="15" x2="40" y2="258" stroke="#A8A29E" strokeWidth="1" />
          {/* Residuals */}
          {pts.map((p, idx) => (
            <line
              key={`r-${idx}`}
              x1={toSvgX(p.x)}
              y1={toSvgY(p.y)}
              x2={toSvgX(p.x)}
              y2={toSvgY(a * p.x + b)}
              stroke="#9A3412"
              strokeWidth="1.2"
              strokeDasharray="3 2"
            />
          ))}
          {/* Line */}
          <line x1={toSvgX(0.4)} y1={toSvgY(a * 0.4 + b)} x2={toSvgX(6.5)} y2={toSvgY(a * 6.5 + b)} stroke="#14532D" strokeWidth="2.2" />
          {/* Points */}
          {pts.map((p, idx) => (
            <circle key={idx} cx={toSvgX(p.x)} cy={toSvgY(p.y)} r="4" fill="#1E3A8A" />
          ))}
          {/* Mean point G */}
          <circle cx={toSvgX(meanX)} cy={toSvgY(meanY)} r="5" fill="#9A3412" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x={toSvgX(meanX) + 7} y={toSvgY(meanY) - 6} fontSize="10" fill="#9A3412" fontWeight="600">G(x̄, ȳ)</text>
        </svg>
      </div>
      <div className="lg:col-span-5 space-y-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-stone-500 font-medium">Moindres carrés</p>
          <h5 className="font-serif text-xl font-semibold text-stone-900">Ajustement affine passant par G(x̄, ȳ)</h5>
          <p className="text-sm text-stone-600 mt-1">
            Modifiez la pente autour de la valeur optimale a* = Cov(X,Y)/V(X) pour observer la somme des carrés des résidus.
          </p>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono tabular-nums text-stone-700">
            <label htmlFor="stat-slope">Écart de pente Δa</label>
            <span>a = {a.toFixed(2)}</span>
          </div>
          <input id="stat-slope" type="range" min={-0.6} max={0.6} step={0.05} value={slopeOffset} onChange={(e) => setSlopeOffset(parseFloat(e.target.value))} className="w-full accent-[#14532D]" />
        </div>
        <div className="border-t border-stone-200 pt-3 text-xs font-mono tabular-nums space-y-1 text-stone-700">
          <div>Droite : y = {a.toFixed(2)}x + {b.toFixed(2)}</div>
          <div className={Math.abs(slopeOffset) < 0.03 ? 'text-[#14532D] font-semibold' : 'text-[#9A3412] font-semibold'}>
            Somme des résidus² : {sse.toFixed(3)} {Math.abs(slopeOffset) < 0.03 ? '(Minimum atteint !)' : ''}
          </div>
        </div>
      </div>
    </div>
  );
};
