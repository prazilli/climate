import { DataPoint } from "./mockData";
import { mapReduce, KeyValue } from "./mapReduce";

interface RegressionIntermediate {
  sumX: number;
  sumY: number;
  sumXY: number;
  sumXX: number;
  count: number;
}

// Simple linear regression using MapReduce
export function calculateLinearRegression(data: DataPoint[]) {
  // 1. Mapper: Transform each data point into intermediate sums
  const mapper = (point: DataPoint): KeyValue<string, RegressionIntermediate>[] => {
    return [{
      key: "global_trend",
      value: {
        sumX: point.year,
        sumY: point.value,
        sumXY: point.year * point.value,
        sumXX: point.year * point.year,
        count: 1
      }
    }];
  };

  // 2. Reducer: Aggregate all intermediate sums
  const reducer = (_key: string, values: RegressionIntermediate[]): RegressionIntermediate => {
    return values.reduce((acc, curr) => ({
      sumX: acc.sumX + curr.sumX,
      sumY: acc.sumY + curr.sumY,
      sumXY: acc.sumXY + curr.sumXY,
      sumXX: acc.sumXX + curr.sumXX,
      count: acc.count + curr.count
    }), { sumX: 0, sumY: 0, sumXY: 0, sumXX: 0, count: 0 });
  };

  // Execute MapReduce
  const results = mapReduce(data, mapper, reducer);
  const stats = results.get("global_trend");

  // Handle edge case or empty data
  if (!stats || stats.count === 0) {
    return { slope: 0, intercept: 0 };
  }

  const { sumX, sumY, sumXY, sumXX, count: n } = stats;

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
