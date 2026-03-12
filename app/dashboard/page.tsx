"use client";

import { useSession, signOut } from "next-auth/react";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type DashboardExpense = {
  id: string;
  project: string;
  category: string;
  date: string;
  amount: number;
};

type DashboardData = {
  stats: {
    totalExpenses: number;
    thisMonth: number;
    activeProjects: number;
  };
  recentExpenses: DashboardExpense[];
  meta: {
    lastUpdated: string;
  };
};

export default function Dashboard() {
  const { data: session } = useSession();
  const [data, setData] = useState<DashboardData | null>(null);
  const [isStreaming, setIsStreaming] = useState<boolean>(true);

  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null;

    const fetchData = async () => {
      try {
        const res = await fetch("/api/dashboard");
        const json: DashboardData = await res.json();
        setData(json);
      } catch {
        setIsStreaming(false);
      }
    };

    fetchData();

    if (isStreaming) {
      intervalId = setInterval(fetchData, 5000);
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isStreaming]);

  const lastUpdated = data?.meta?.lastUpdated;
  const lastUpdatedLabel = useMemo(() => {
    if (!lastUpdated) return "";
    const date = new Date(lastUpdated);
    return date.toLocaleTimeString();
  }, [lastUpdated]);

  if (!session || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-900">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex">

      <aside className="w-64 bg-white border-r border-gray-200 p-6 hidden md:flex flex-col">
        <h2 className="text-xl font-semibold mb-10">ExpenseDesk</h2>
        <nav className="flex flex-col gap-4 text-gray-600">
          <a className="hover:text-black transition">Dashboard</a>
          <a className="hover:text-black transition">Expenses</a>
          <a className="hover:text-black transition">Reports</a>
          <a className="hover:text-black transition">Team</a>
          <a className="hover:text-black transition">Settings</a>
        </nav>
        <div className="mt-auto pt-10 border-t border-gray-200">
          <button
            onClick={() => signOut()}
            className="text-sm text-red-500 hover:text-red-600 transition"
          >
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 p-10">

        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-semibold">
              Welcome, {session.user?.name}
            </h1>
            <p className="text-gray-500 text-sm">
              Here’s your financial overview
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 border ${
                isStreaming
                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                  : "border-amber-200 bg-amber-50 text-amber-700"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isStreaming ? "bg-emerald-500 animate-pulse" : "bg-amber-500"
                }`}
              />
              {isStreaming ? "Live updating" : "Live feed paused"}
            </span>
            {lastUpdatedLabel && (
              <span>Last updated at {lastUpdatedLabel}</span>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <AnimatePresence>
            <motion.div
              key={data.stats.totalExpenses}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200"
            >
              <p className="text-gray-500 text-sm">Total Expenses</p>
              <h2 className="text-2xl font-semibold mt-2">
                ₹{data.stats.totalExpenses.toLocaleString()}
              </h2>
            </motion.div>

            <motion.div
              key={data.stats.thisMonth}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, delay: 0.05 }}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200"
            >
              <p className="text-gray-500 text-sm">This Month</p>
              <h2 className="text-2xl font-semibold mt-2">
                ₹{data.stats.thisMonth.toLocaleString()}
              </h2>
            </motion.div>

            <motion.div
              key={data.stats.activeProjects}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200"
            >
              <p className="text-gray-500 text-sm">Active Projects</p>
              <h2 className="text-2xl font-semibold mt-2">
                {data.stats.activeProjects}
              </h2>
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Recent Expenses</h3>
            <button
              onClick={() => setIsStreaming((prev) => !prev)}
              className="text-xs px-3 py-1 rounded-full border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition"
            >
              {isStreaming ? "Pause live view" : "Resume live view"}
            </button>
          </div>

          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-500 text-sm border-b border-gray-200">
                <th className="pb-3">Project</th>
                <th className="pb-3">Category</th>
                <th className="pb-3">Date</th>
                <th className="pb-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {data.recentExpenses.map((item) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="border-b border-gray-100"
                >
                  <td className="py-3">{item.project}</td>
                  <td>{item.category}</td>
                  <td>
                    {new Date(item.date).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="text-right font-medium">
                    ₹{item.amount.toLocaleString()}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>

      </main>
    </div>
  );
}