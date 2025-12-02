import React from "react";
import {
  TrendingUp,
  Users,
  Eye,
  Clock,
  Download,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Analytics = () => {
  const { user } = useAuth();

  const metrics = [
    {
      icon: Eye,
      label: "Total Views",
      value: "45.2K",
      change: "+12.3%",
      description: "Across all platforms",
    },
    {
      icon: Users,
      label: "Engagements",
      value: "8.7K",
      change: "+8.1%",
      description: "Likes, comments, shares",
    },
    {
      icon: Clock,
      label: "Avg. Time",
      value: "2m 34s",
      change: "+15.2%",
      description: "Time spent on content",
    },
    {
      icon: TrendingUp,
      label: "Growth Rate",
      value: "24.5%",
      change: "+5.7%",
      description: "Monthly growth",
    },
  ];

  const platformData = [
    { platform: "Twitter", views: 15200, engagement: 3200, growth: 12 },
    { platform: "LinkedIn", views: 18700, engagement: 2800, growth: 18 },
    { platform: "Facebook", views: 23400, engagement: 4500, growth: 8 },
    { platform: "Instagram", views: 29800, engagement: 5200, growth: 22 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Analytics
            {user?.name ? (
              <span className="text-sm text-slate-500 ml-3">— {user.name}</span>
            ) : null}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Deep insights to optimize your content strategy.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-200 shadow-sm hover:shadow-md">
            <Download className="h-4 w-4 text-slate-600" /> Export CSV
          </button>
          <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary-600 to-blue-600 text-white font-semibold">
            Open Report
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((m, i) => {
          const Icon = m.icon;
          return (
            <div
              key={i}
              className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-500">{m.label}</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">
                    {m.value}
                  </p>
                  <p className="mt-1 text-sm text-green-600 font-medium">
                    {m.change}{" "}
                    <span className="text-slate-400 font-normal">
                      vs last period
                    </span>
                  </p>
                </div>
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary-50">
                  <Icon className="h-6 w-6 text-primary-600" />
                </div>
              </div>

              <p className="mt-4 text-sm text-slate-500">{m.description}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Platform performance */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Platform Performance
            </h2>
            <p className="text-sm text-slate-500">Overview by channel</p>
          </div>

          <div className="space-y-3">
            {platformData.map((p, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 rounded-lg border border-slate-100"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      p.platform === "Twitter"
                        ? "bg-blue-400"
                        : p.platform === "LinkedIn"
                        ? "bg-sky-600"
                        : p.platform === "Facebook"
                        ? "bg-indigo-700"
                        : "bg-pink-500"
                    }`}
                  />
                  <div>
                    <p className="font-medium text-slate-900">{p.platform}</p>
                    <p className="text-sm text-slate-500">
                      {p.views.toLocaleString()} views
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-medium text-slate-900">
                    {p.engagement.toLocaleString()}
                  </p>
                  <p className="text-sm text-green-600">+{p.growth}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Engagement overview */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Engagement Overview
            </h2>
            <p className="text-sm text-slate-500">
              Engagement rate by platform
            </p>
          </div>

          <div className="space-y-4">
            {["Twitter", "LinkedIn", "Facebook", "Instagram"].map(
              (platform, index) => {
                const pct = 70 + index * 10;
                return (
                  <div key={platform}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium text-slate-700">
                        {platform}
                      </span>
                      <span className="text-sm text-slate-500">{pct}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div
                        className="bg-primary-600 h-2 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              }
            )}
          </div>
        </div>
      </div>

      {/* Performance trends */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm mt-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">
              Performance Trends
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Quick snapshot of recent trends
            </p>
          </div>
          <TrendingUp className="h-6 w-6 text-green-500" />
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="col-span-2 bg-gradient-to-br from-primary-50 to-blue-50 rounded-lg p-6 flex flex-col justify-center items-center">
            <p className="text-sm text-slate-500">
              Detailed charts coming soon
            </p>
            <div className="mt-4 text-2xl font-bold text-slate-900">
              +12% Engagement
            </div>
            <div className="mt-3 w-full">
              <svg
                className="w-full h-28"
                viewBox="0 0 100 40"
                preserveAspectRatio="none"
              >
                <polyline
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="2"
                  points="0,25 10,18 20,22 30,14 40,16 50,10 60,12 70,8 80,10 90,6 100,4"
                />
              </svg>
            </div>
          </div>

          <div className="rounded-lg p-4 border border-slate-100 bg-white">
            <h4 className="text-sm font-medium text-slate-900">Top Insights</h4>
            <ul className="mt-3 text-sm text-slate-600 space-y-2">
              <li>Best posting times: 9–11 AM on weekdays.</li>
              <li>Image posts get ~35% more clicks.</li>
              <li>Use 2–3 targeted hashtags for reach.</li>
            </ul>
            <div className="mt-4">
              <button className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-primary-600 to-blue-600 text-white font-medium">
                View full insights
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
