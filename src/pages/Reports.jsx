import Layout from "../components/Layout";
import CardStat from "../components/CardStat";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { month: "Jan", sales: 400 },
  { month: "Feb", sales: 300 },
  { month: "Mar", sales: 600 },
  { month: "Apr", sales: 800 },
  { month: "May", sales: 700 },
];

export default function Reports() {
  const totalSales = data.reduce((sum, d) => sum + d.sales, 0);
  const avgSales = Math.round(totalSales / data.length);
  const bestMonth = data.reduce((a, b) =>
    b.sales > a.sales ? b : a
  ).month;

  return (
    <Layout>
      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Sales Report</h1>
        <p className="text-sm text-gray-500">
          Monthly sales performance overview
        </p>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <CardStat
          title="Total Sales"
          value={`Rp ${totalSales.toLocaleString("id-ID")}`}
        />
        <CardStat
          title="Average Monthly Sales"
          value={`Rp ${avgSales.toLocaleString("id-ID")}`}
        />
        <CardStat title="Best Month" value={bestMonth} />
      </div>

      {/* CHART */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-800 text-lg">
            Sales Trend
          </h2>
          <span className="text-sm text-gray-500">
            Monthly performance
          </span>
        </div>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 10, right: 20, left: -10, bottom: 10 }}>
              <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#6b7280" }} />
              <YAxis tick={{ fontSize: 12, fill: "#6b7280" }} />
              <Tooltip
                contentStyle={{ borderRadius: "8px", borderColor: "#d1d5db" }}
              />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#6366f1"
                strokeWidth={3}
                dot={{ r: 4, fill: "#6366f1" }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Layout>
  );
}
