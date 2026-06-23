import React, { useEffect, useState } from "react";
import API from "../api";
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

// Simple circular progress component
const CircularGauge = ({ percent }) => {
  const strokeColor = percent >= 75 ? "#22c55e" : percent >= 50 ? "#facc15" : "#ef4444";

  return (
    <div className="flex flex-col items-center mb-6">
      <div className="relative w-40 h-40">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="80"
            cy="80"
            r="70"
            stroke="#e5e7eb"
            strokeWidth="15"
            fill="none"
          />
          <circle
            cx="80"
            cy="80"
            r="70"
            stroke={strokeColor}
            strokeWidth="15"
            fill="none"
            strokeDasharray={`${(percent * 440) / 100} 440`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <p className="text-3xl font-bold text-gray-800">{percent}%</p>
            <p className="text-gray-500 text-sm">Completed</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProgressPage = () => {
  const [progress, setProgress] = useState([]);
  const [stats, setStats] = useState({ done: 0, skipped: 0, percent: 0 });

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await API.get("/customer/progress", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setProgress(data);

      const done = data.filter((p) => p.status === "Done").length;
      const skipped = data.filter((p) => p.status === "Skipped").length;
      const total = done + skipped;
      const percent = total > 0 ? Math.round((done / total) * 100) : 0;

      setStats({ done, skipped, percent });
    } catch (err) {
      console.error("Error fetching progress:", err);
    }
  };

  const chartData = [
    { name: "Done ✅", value: stats.done },
    { name: "Skipped ❌", value: stats.skipped },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">
          📈 Your Workout Progress
        </h1>

        {/* Circular Gauge */}
        <CircularGauge percent={stats.percent} />

        {/* Bar Chart */}
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#4CAF50" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Progress Log Table */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-3">🕒 Recent Activity</h2>
          {progress.length > 0 ? (
            <table className="w-full border border-gray-200 rounded-lg">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 border-b">Date</th>
                  <th className="p-2 border-b">Workout</th>
                  <th className="p-2 border-b">Status</th>
                  <th className="p-2 border-b">Notes</th>
                </tr>
              </thead>
              <tbody>
                {progress.map((p) => (
                  <tr key={p._id} className="text-center hover:bg-gray-50">
                    <td className="p-2 border-b">
                      {new Date(p.date).toLocaleDateString()}
                    </td>
                    <td className="p-2 border-b">
                      {p.workout ? p.workout.day || "N/A" : "N/A"}
                    </td>
                    <td
                      className={`p-2 border-b font-semibold ${
                        p.status === "Done" ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {p.status}
                    </td>
                    <td className="p-2 border-b">{p.notes || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-gray-500 text-center">No progress data yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProgressPage;
