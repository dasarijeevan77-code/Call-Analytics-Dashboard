import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

interface DataPoint {
  day: string;
  calls: number;
}

export default function ChartComponent({ data }: { data: DataPoint[] }) {
  return (
    <div style={{ marginTop: "2rem" }}>
      <LineChart width={500} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="day" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="calls" stroke="#4f46e5" strokeWidth={2} />
      </LineChart>
    </div>
  );
}
