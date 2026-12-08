import React from 'react';

interface XSplitGeometryProps {
  upperLeftRef: React.RefObject<HTMLDivElement | null>;
  lowerRightRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Exact symmetrical geometric X constructed as a crisp SVG vector,
 * divided along its main diagonal (0,0 -> 100,100) into two interlocking halves
 * so both halves align seamlessly before splitting apart.
 */
const XVectorSvg: React.FC<{ idPrefix: string }> = ({ idPrefix }) => (
  <svg
    viewBox="0 0 100 100"
    className="w-full h-full overflow-visible"
    fill="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id={`${idPrefix}-blue`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#78AFFF" />
        <stop offset="45%" stopColor="#0755F5" />
        <stop offset="100%" stopColor="#003BCB" />
      </linearGradient>
    </defs>

    {/* Symmetrical sharp geometric X paths */}
    <g>
      <polygon
        points="10,8 26,8 90,92 74,92"
        className="x-poly-white"
        fill="#FFFFFF"
      />
      <polygon
        points="74,8 90,8 26,92 10,92"
        className="x-poly-white"
        fill="#FFFFFF"
      />
      <polygon
        points="10,8 26,8 90,92 74,92"
        className="x-poly-blue opacity-0"
        fill={`url(#${idPrefix}-blue)`}
      />
      <polygon
        points="74,8 90,8 26,92 10,92"
        className="x-poly-blue opacity-0"
        fill={`url(#${idPrefix}-blue)`}
      />
    </g>
  </svg>
);

export const XSplitGeometry: React.FC<XSplitGeometryProps> = ({
  upperLeftRef,
  lowerRightRef,
}) => {
  return (
    <div className="relative w-[76vmin] h-[76vmin] max-w-[720px] max-h-[720px] will-change-transform">
      {/* Upper-Left Diagonal Half */}
      <div
        ref={upperLeftRef}
        className="absolute inset-0 will-change-transform"
        style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
      >
        <XVectorSvg idPrefix="ul" />
      </div>

      {/* Lower-Right Diagonal Half */}
      <div
        ref={lowerRightRef}
        className="absolute inset-0 will-change-transform"
        style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
      >
        <XVectorSvg idPrefix="lr" />
      </div>
    </div>
  );
};
