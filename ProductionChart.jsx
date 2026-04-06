import { LineChart,Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { day: "Mon", output: 120 },
  { day: "Tue", output: 150 },
  { day: "Wed", output: 170 },
  { day: "Thu", output: 140 },
  { day: "Fri", output: 190 },
];
const chartData = inventory.map(i => ({
  name: i.item,
  stock: i.stock
}));
function ProductionChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <XAxis dataKey="day" />
        <YAxis />
        <Tooltip />
        <Line dataKey="output" stroke="#3b82f6" />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default ProductionChart;