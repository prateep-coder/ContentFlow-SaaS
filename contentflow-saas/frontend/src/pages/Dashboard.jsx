import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Calendar,
  BarChart3,
  FileText,
  Users,
  TrendingUp,
  Eye,
  ChevronRight,
} from "lucide-react";

const StatCard = ({ icon: Icon, label, value, change, trend }) => (
  <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
        <p
          className={`mt-1 text-sm font-medium ${
            trend === "up" ? "text-green-600" : "text-red-600"
          }`}
        >
          {change}{" "}
          <span className="text-slate-400 font-normal">vs last week</span>
        </p>
      </div>
      <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary-50">
        <Icon className="h-6 w-6 text-primary-600" />
      </div>
    </div>
  </div>
);

const ActivityItem = ({ activity }) => (
  <div className="flex items-center justify-between py-3">
    <div>
      <p className="font-medium text-slate-900">{activity.action}</p>
      <p className="text-sm text-slate-500">{activity.platform}</p>
    </div>
    <div className="text-sm text-slate-400">{activity.time}</div>
  </div>
);

const Dashboard = () => {
  const { user } = useAuth();

  const stats = [
    {
      icon: FileText,
      label: "Scheduled Posts",
      value: "24",
      change: "+12%",
      trend: "up",
    },
    {
      icon: Eye,
      label: "Total Views",
      value: "12.4K",
      change: "+8%",
      trend: "up",
    },
    {
      icon: Users,
      label: "Engagements",
      value: "2.3K",
      change: "+15%",
      trend: "up",
    },
    {
      icon: BarChart3,
      label: "Performance Score",
      value: "84%",
      change: "+5%",
      trend: "up",
    },
  ];

  const recentActivities = [
    {
      id: 1,
      action: "Post scheduled",
      platform: "Twitter",
      time: "2 hours ago",
    },
    {
      id: 2,
      action: "Post published",
      platform: "LinkedIn",
      time: "4 hours ago",
    },
    { id: 3, action: "Analytics updated", platform: "All", time: "1 day ago" },
    {
      id: 4,
      action: "New team member",
      platform: "Settings",
      time: "1 day ago",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Welcome back{user?.name ? `, ${user.name}` : ""}!
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Overview of your content performance and recent activity.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/content"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-200 shadow-sm hover:shadow-md"
            >
              <Calendar className="h-4 w-4 text-primary-600" /> New Post
            </Link>
            <Link
              to="/analytics"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary-600 to-blue-600 text-white font-semibold"
            >
              View Analytics
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((s, i) => (
          <StatCard
            key={i}
            icon={s.icon}
            label={s.label}
            value={s.value}
            change={s.change}
            trend={s.trend}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Quick actions + Recent */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              Quick actions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                to="/content"
                className="flex items-center gap-4 p-4 rounded-lg border border-slate-100 hover:bg-primary-50 transition"
              >
                <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                  <Calendar className="h-5 w-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">Schedule Content</p>
                  <p className="text-sm text-slate-500">
                    Create and schedule posts
                  </p>
                </div>
                <ChevronRight className="ml-auto h-4 w-4 text-slate-400" />
              </Link>

              <Link
                to="/analytics"
                className="flex items-center gap-4 p-4 rounded-lg border border-slate-100 hover:bg-primary-50 transition"
              >
                <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                  <BarChart3 className="h-5 w-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">Analytics</p>
                  <p className="text-sm text-slate-500">
                    View performance metrics
                  </p>
                </div>
                <ChevronRight className="ml-auto h-4 w-4 text-slate-400" />
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              Recent activity
            </h2>
            <div className="divide-y divide-slate-100">
              {recentActivities.map((a) => (
                <ActivityItem key={a.id} activity={a} />
              ))}
            </div>
            <div className="mt-4 text-right">
              <Link
                to="/activity"
                className="text-sm text-primary-600 hover:underline"
              >
                View all activity
              </Link>
            </div>
          </div>
        </div>

        {/* Right: Performance overview */}
        <aside className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Performance overview
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Engagement and reach trends
                </p>
              </div>
              <TrendingUp className="h-6 w-6 text-green-500" />
            </div>

            <div className="mt-4">
              <div className="w-full h-36 rounded-lg bg-gradient-to-r from-green-50 to-blue-50 p-4 flex items-center">
                {/* Placeholder sparklines / chart */}
                <div className="w-full">
                  <div className="flex justify-between items-center mb-2">
                    <div>
                      <p className="text-sm text-slate-500">This week</p>
                      <p className="text-2xl font-bold text-slate-900">+15%</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-500">Avg engagement</p>
                      <p className="text-lg font-medium text-slate-900">2.3K</p>
                    </div>
                  </div>

                  <svg
                    className="w-full h-20"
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

              <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
                <div>Top platform: Twitter</div>
                <div>Avg clicks: 120</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">
              Tips & insights
            </h3>
            <ul className="mt-3 space-y-3 text-sm text-slate-600">
              <li>Post between 9–11 AM for highest engagement.</li>
              <li>Include images to increase clicks by up to 35%.</li>
              <li>Try 2–3 hashtags to maximize reach on Twitter.</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Dashboard;
