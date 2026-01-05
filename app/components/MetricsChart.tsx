'use client';

import { ThreeScene, ThreeChart } from './ThreeScene';

const metricsData = [
  { value: 99.9, label: 'Uptime' },
  { value: 85, label: 'Performance' },
  { value: 92, label: 'Compliance' },
  { value: 78, label: 'Scale' },
  { value: 95, label: 'Reliability' },
];

export default function MetricsChart() {
  return (
    <div className="w-full h-[400px] relative">
      <ThreeScene>
        <ThreeChart data={metricsData} />
      </ThreeScene>
    </div>
  );
}

