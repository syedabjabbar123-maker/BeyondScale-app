import React from 'react';
import { Activity } from 'lucide-react';

interface RadarProps {
  scores: {
    metabolicAirway: number;
    bodyComposition: number;
    hormonesSleep: number;
    medicationHarmony: number;
    regainResilience: number;
    careAccess: number;
  };
}

export const HealthRadarChart: React.FC<RadarProps> = ({ scores }) => {
  // SVG Radar setup
  const size = 320;
  const center = size / 2;
  const radius = 110;

  const labels = [
    { key: 'metabolicAirway', name: 'Airway & Oxygen', score: scores.metabolicAirway },
    { key: 'bodyComposition', name: 'Muscle Preservation', score: scores.bodyComposition },
    { key: 'hormonesSleep', name: 'Sleep & Stress', score: scores.hormonesSleep },
    { key: 'medicationHarmony', name: 'Medication Balance', score: scores.medicationHarmony },
    { key: 'regainResilience', name: 'Regain Biology', score: scores.regainResilience },
    { key: 'careAccess', name: 'Care & Insurance Access', score: scores.careAccess }
  ];

  const totalPoints = labels.length;

  // Calculate coordinates for a score (0 to 100)
  const getCoordinates = (index: number, score: number) => {
    const angle = (Math.PI * 2 / totalPoints) * index - Math.PI / 2;
    const r = (score / 100) * radius;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y };
  };

  // Concentric polygon grids (20%, 40%, 60%, 80%, 100%)
  const gridLevels = [0.2, 0.4, 0.6, 0.8, 1.0];

  const dataPolygonPoints = labels
    .map((item, idx) => {
      const { x, y } = getCoordinates(idx, item.score);
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl flex flex-col items-center">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-400 mb-1 w-full text-left">
        <Activity className="w-4 h-4" />
        Multi-Dimensional Health Profile
      </div>
      <h3 className="text-lg font-bold text-white mb-4 w-full text-left">
        Beyond Scale Health Radar
      </h3>

      <div className="relative w-full max-w-[340px] aspect-square flex items-center justify-center">
        <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full overflow-visible">
          {/* Background Concentric Polygons */}
          {gridLevels.map((level) => {
            const points = labels
              .map((_, idx) => {
                const angle = (Math.PI * 2 / totalPoints) * idx - Math.PI / 2;
                const r = level * radius;
                const x = center + r * Math.cos(angle);
                const y = center + r * Math.sin(angle);
                return `${x},${y}`;
              })
              .join(' ');
            return (
              <polygon
                key={level}
                points={points}
                fill="none"
                stroke="#334155"
                strokeWidth="1"
                strokeDasharray={level < 1.0 ? '3 3' : 'none'}
              />
            );
          })}

          {/* Radial Spokes */}
          {labels.map((_, idx) => {
            const angle = (Math.PI * 2 / totalPoints) * idx - Math.PI / 2;
            const x = center + radius * Math.cos(angle);
            const y = center + radius * Math.sin(angle);
            return (
              <line
                key={idx}
                x1={center}
                y1={center}
                x2={x}
                y2={y}
                stroke="#334155"
                strokeWidth="1"
              />
            );
          })}

          {/* User Score Filled Polygon */}
          <polygon
            points={dataPolygonPoints}
            fill="rgba(20, 184, 166, 0.35)"
            stroke="#14b8a6"
            strokeWidth="2.5"
            className="transition-all duration-500"
          />

          {/* Score Points (Dots) */}
          {labels.map((item, idx) => {
            const { x, y } = getCoordinates(idx, item.score);
            return (
              <circle
                key={idx}
                cx={x}
                cy={y}
                r="4"
                fill="#2dd4bf"
                stroke="#0f172a"
                strokeWidth="2"
              />
            );
          })}

          {/* Category Labels */}
          {labels.map((item, idx) => {
            const angle = (Math.PI * 2 / totalPoints) * idx - Math.PI / 2;
            const labelRadius = radius + 28;
            const x = center + labelRadius * Math.cos(angle);
            const y = center + labelRadius * Math.sin(angle);
            
            let textAnchor: 'end' | 'middle' | 'start' = 'middle';
            if (x < center - 20) textAnchor = 'end';
            if (x > center + 20) textAnchor = 'start';

            return (
              <text
                key={idx}
                x={x}
                y={y}
                textAnchor={textAnchor}
                dominantBaseline="central"
                fill="#cbd5e1"
                fontSize="10"
                fontWeight="600"
              >
                {item.name} ({Math.round(item.score)})
              </text>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-800 text-[11px] text-slate-400 text-center w-full">
        Higher values across all 6 axes reflect optimal health resilience, minimal unscreened risks, and care readiness.
      </div>
    </div>
  );
};
