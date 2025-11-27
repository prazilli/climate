import { DataPoint } from "./mockData";

// Simple linear regression
export function calculateLinearRegression(data: DataPoint[]) {
  const n = data.length;
  let sumX = 0;
  let sumY = 0;
  let sumXY = 0;
  let sumXX = 0;

  data.forEach(point => {
    sumX += point.year;
    sumY += point.value;
    sumXY += point.year * point.value;
    sumXX += point.year * point.year;
  });

  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  return { slope, intercept };
}

export function generateProjection(data: DataPoint[], yearsAhead: number = 20): DataPoint[] {
  const { slope, intercept } = calculateLinearRegression(data);
  const lastYear = data[data.length - 1].year;
  
  const projection = [];
  for (let i = 1; i <= yearsAhead; i++) {
    const year = lastYear + i;
    const value = slope * year + intercept;
    projection.push({ year, value, isProjection: true });
  }
  
  return projection;
}
