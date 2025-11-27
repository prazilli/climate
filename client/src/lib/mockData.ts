
export interface DataPoint {
  year: number;
  value: number;
  smoothed?: number;
  isProjection?: boolean;
}

export const temperatureData: DataPoint[] = Array.from({ length: 144 }, (_, i) => {
  const year = 1880 + i;
  // Mock rising temperature trend with noise
  const base = -0.2 + (i / 144) * 1.2; 
  const noise = (Math.random() - 0.5) * 0.2;
  return {
    year,
    value: Number((base + noise).toFixed(2)),
    smoothed: Number(base.toFixed(2))
  };
});

export const co2Data: DataPoint[] = Array.from({ length: 66 }, (_, i) => {
  const year = 1958 + i;
  // Keeling curve approximation
  const value = 315 + Math.pow(i, 1.5) * 0.05 + Math.sin(i) * 2;
  return {
    year,
    value: Number(value.toFixed(1))
  };
});

export const seaLevelData: DataPoint[] = Array.from({ length: 140 }, (_, i) => {
  const year = 1880 + i;
  // Mock rising sea level (mm)
  const value = -160 + (i / 140) * 250;
  return {
    year,
    value: Number(value.toFixed(1))
  };
});

export const phData: DataPoint[] = Array.from({ length: 35 }, (_, i) => {
  const year = 1988 + i;
  // Ocean acidification (dropping pH)
  const value = 8.11 - (i / 35) * 0.06;
  return {
    year,
    value: Number(value.toFixed(3))
  };
});

export const metrics = [
  {
    id: 'temp',
    label: 'Global Temp Anomaly',
    value: '+1.18°C',
    change: '+0.15°C / decade',
    trend: 'up',
    color: 'hsl(12 76% 61%)',
    description: 'Relative to 1951-1980 average'
  },
  {
    id: 'co2',
    label: 'Atmospheric CO2',
    value: '421 ppm',
    change: '+2.4 ppm / year',
    trend: 'up',
    color: 'hsl(150 60% 45%)',
    description: 'Mauna Loa Observatory'
  },
  {
    id: 'sea',
    label: 'Sea Level Rise',
    value: '+101 mm',
    change: '+3.4 mm / year',
    trend: 'up',
    color: 'hsl(199 89% 48%)',
    description: 'Since 1993 satellite record'
  },
  {
    id: 'ph',
    label: 'Ocean pH',
    value: '8.05',
    change: '-0.002 / year',
    trend: 'down',
    color: 'hsl(280 65% 60%)',
    description: 'Surface ocean acidity'
  }
];
