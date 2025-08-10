import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

type SeriesData = {
  name: string;
  data: number[];
};

type ChartAjuanProps = {
  series: SeriesData[];
};

const ChartAjuan: React.FC<ChartAjuanProps> = ({ series }) => {
  // Format data sesuai dengan yang dibutuhkan oleh Recharts
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  // Merge all series into a single array with each series as a separate key
  const data = months.map((month, idx) => {
    const entry: { [key: string]: string | number } = { name: month };
    series.forEach((s) => {
      entry[s.name] = s.data[idx];
    });
    return entry;
  });

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        {series.map((s, idx) => (
          <Bar
            className="rounded-t-xl"
            key={idx}
            dataKey={s.name}
            fill={idx % 2 === 0 ? "#6FAA8F" : "#82ca9d"}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
};

export default ChartAjuan;
