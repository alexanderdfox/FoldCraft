import React from 'react';
import { OrigamiModel } from '../types/origami';
import { adjustShade } from '../utils/color';

interface ModelPreviewThumbProps {
  model: OrigamiModel;
}

export const ModelPreviewThumb: React.FC<ModelPreviewThumbProps> = ({ model }) => {
  // Use the final step polygons as a clean miniature silhouette
  const lastStep = model.steps[model.steps.length - 1];
  const polygons = lastStep?.polygons ?? [
    { points: [[30, 30], [170, 30], [170, 170], [30, 170]], side: 'front' as const },
  ];

  return (
    <svg
      width="84"
      height="84"
      viewBox="0 0 200 200"
      aria-hidden="true"
      style={{
        filter: 'drop-shadow(0 4px 8px rgba(28, 27, 24, 0.14))',
        flexShrink: 0,
      }}
    >
      {polygons.map((poly, idx) => (
        <polygon
          key={idx}
          points={poly.points.map((p) => p.join(',')).join(' ')}
          fill={adjustShade(
            poly.side === 'front' ? model.frontColor : model.backColor,
            poly.shade ?? 0
          )}
          stroke="#2c2924"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
};
