import React from 'react';
import Svg, {Path, Defs, LinearGradient, Stop} from 'react-native-svg';

interface CircularProgressProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  gap?: number;
  minScore?: number;
  maxScore?: number;
  backgroundColor?: string;
}

const CircularProgress: React.FC<CircularProgressProps> = ({
  score,
  size = 280,
  strokeWidth = 6,
  gap = 5,
  minScore = 650,
  maxScore = 850,
  backgroundColor = '#E5E7EB',
}) => {
  const radius = (size - strokeWidth) / 2;
  const center = size / 2;

  const gradientColors = [
    {start: '#FF3B30', end: '#FF9500'},
    {start: '#FF9500', end: '#FFCC00'},
    {start: '#FFCC00', end: '#4CD964'},
    {start: '#4CD964', end: '#34C759'},
  ];

  const totalSegments = gradientColors.length;
  const firstSegmentAngle = 90;
  const remainingSegments = 3;
  const remainingAngle = 90;
  const otherSegmentAngle = remainingAngle / remainingSegments;
  const normalizedScore = Math.max(minScore, Math.min(maxScore, score));
  const progress = ((normalizedScore - minScore) / (maxScore - minScore)) * 100;
  const progressRatio = progress / 100;
  const filledSegments = Math.floor(progressRatio * totalSegments);
  const partialFill = (progressRatio * totalSegments) % 1;

  const createSegmentPath = (index: number, fillRatio: number = 1) => {
    let segmentAngle = index === 0 ? firstSegmentAngle : otherSegmentAngle;
    let startAngle = 180;

    if (index === 0) {
      startAngle = 180 + gap / 2;
    } else {
      startAngle =
        180 + firstSegmentAngle + (index - 1) * otherSegmentAngle + gap / 2;
    }

    const endAngle = startAngle + (segmentAngle - gap) * fillRatio;

    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;

    const x1 = center + radius * Math.cos(startRad);
    const y1 = center + radius * Math.sin(startRad);
    const x2 = center + radius * Math.cos(endRad);
    const y2 = center + radius * Math.sin(endRad);

    const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;

    return `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`;
  };

  return (
    <Svg width={size} height={size / 2 + strokeWidth}>
      <Defs>
        {gradientColors.map((gradient, index) => (
          <LinearGradient
            key={`gradient-${index}`}
            id={`segmentGradient${index}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%">
            <Stop offset="0%" stopColor={gradient.start} stopOpacity="1" />
            <Stop offset="100%" stopColor={gradient.end} stopOpacity="1" />
          </LinearGradient>
        ))}
      </Defs>

      {gradientColors.map((_, index) => (
        <Path
          key={`bg-${index}`}
          d={createSegmentPath(index, 1)}
          fill="none"
          stroke={backgroundColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      ))}

      {gradientColors.map((_, index) => {
        let fillRatio = 0;

        if (index < filledSegments) {
          fillRatio = 1;
        } else if (index === filledSegments) {
          fillRatio = partialFill;
        }

        if (fillRatio === 0) return null;

        return (
          <Path
            key={`fill-${index}`}
            d={createSegmentPath(index, fillRatio)}
            fill="none"
            stroke={`url(#segmentGradient${index})`}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
        );
      })}
    </Svg>
  );
};

export default CircularProgress;

