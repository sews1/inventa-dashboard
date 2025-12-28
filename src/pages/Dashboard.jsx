import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import CardStat from "../components/CardStat";
import { getProducts } from "../services/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const data = await getProducts();
      setProducts(Array.isArray(data) ? data : []);
      setLoading(false);
    }
    loadData();
  }, []);

  const totalProducts = products.length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const totalValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);
  const lowStockProducts = products.filter((p) => p.stock < 10);

  return (
    <Layout>
      {/* HEADER */}
      <div className="mb-8 pb-4 border-b border-slate-200">
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
          Dashboard
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Overview of your inventory performance and stock status
        </p>
      </div>

      {loading ? (
        <p className="text-gray-500">Loading dashboard...</p>
      ) : (
        <>
          {/* STAT CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <CardStat title="Total Products" value={totalProducts} />
            <CardStat title="Total Stock" value={totalStock} />
            <CardStat
              title="Inventory Value"
              value={`Rp ${totalValue.toLocaleString("id-ID")}`}
            />
            <CardStat
              title="Low Stock Items"
              value={lowStockProducts.length}
              className={lowStockProducts.length > 0 ? "bg-red-50 text-red-600" : ""}
            />
          </div>

          {/* LOW STOCK ALERT */}
          {lowStockProducts.length > 0 && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-red-600 mb-2">
                ⚠ Low Stock Alert
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {lowStockProducts.map((p) => (
                  <div
                    key={p.id}
                    className="bg-red-50 border border-red-200 rounded-xl p-4 shadow-sm"
                  >
                    <p className="text-sm text-red-600 font-medium">{p.name}</p>
                    <p className="text-gray-700">
                      Stock remaining: <span className="font-semibold">{p.stock}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STOCK BAR CHART */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-md mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800">Stock per Product</h2>
              <span className="text-sm text-slate-400">Current stock distribution</span>
            </div>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={products} margin={{ top: 10, right: 0, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#64748b" }} />
                  <YAxis tick={{ fontSize: 12, fill: "#64748b" }} />
                  <Tooltip
                    cursor={{ fill: "rgba(99,102,241,0.1)" }}
                    contentStyle={{ borderRadius: "8px", borderColor: "#e2e8f0" }}
                  />
                  <Bar dataKey="stock" fill="#6366f1" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* INVENTORY VALUE TREND */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-md">
            <h2 className="text-lg font-semibold text-slate-800 mb-4">Inventory Value Trend</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={products.map((p) => ({
                    name: p.name,
                    value: p.price * p.stock,
                  }))}
                >
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#64748b" }} />
                  <YAxis tick={{ fontSize: 12, fill: "#64748b" }} />
                  <Tooltip
                    contentStyle={{ borderRadius: "8px", borderColor: "#e2e8f0" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}
    </Layout>
  );
}
