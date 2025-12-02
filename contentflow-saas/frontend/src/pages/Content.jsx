import React, { useState, useEffect } from "react";
import { Plus, Calendar, Edit2, Trash2 } from "lucide-react";
import { contentAPI } from "../utils/api";

const Content = () => {
  const [contents, setContents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    platform: "twitter",
    scheduleDate: "",
  });

  useEffect(() => {
    fetchContents();
  }, []);

  const fetchContents = async () => {
    try {
      const response = await contentAPI.get("/");
      setContents(response.data.data || []);
    } catch (error) {
      console.error("Error fetching contents:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await contentAPI.post("/", formData);
      setShowModal(false);
      setFormData({
        title: "",
        content: "",
        platform: "twitter",
        scheduleDate: "",
      });
      fetchContents();
    } catch (error) {
      console.error("Error creating content:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this content?")) {
      try {
        await contentAPI.delete(`/${id}`);
        fetchContents();
      } catch (error) {
        console.error("Error deleting content:", error);
      }
    }
  };

  const platforms = {
    twitter: { name: "Twitter", color: "bg-blue-100 text-blue-800" },
    linkedin: { name: "LinkedIn", color: "bg-sky-100 text-sky-800" },
    facebook: { name: "Facebook", color: "bg-indigo-100 text-indigo-800" },
    instagram: { name: "Instagram", color: "bg-pink-100 text-pink-800" },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Content Management
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Create, schedule and publish across platforms
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary-600 to-blue-600 text-white font-semibold shadow hover:scale-[1.02] transition"
          >
            <Plus className="h-4 w-4" /> New Content
          </button>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 gap-6">
        {contents.length > 0 ? (
          contents.map((c) => (
            <div
              key={c._id}
              className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">
                        {c.title}
                      </h3>
                      <p className="text-sm text-slate-500 mt-1 line-clamp-3">
                        {c.content}
                      </p>
                    </div>

                    <div className="flex items-start gap-2">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          platforms[c.platform]?.color ||
                          "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {platforms[c.platform]?.name || c.platform}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-4 text-sm text-slate-500">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-slate-400" />
                      <span>
                        Scheduled for{" "}
                        {new Date(c.scheduleDate).toLocaleString()}
                      </span>
                    </div>
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        c.status === "published"
                          ? "bg-green-100 text-green-800"
                          : c.status === "scheduled"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {c.status}
                    </span>
                  </div>
                </div>

                <div className="flex-shrink-0 flex items-start gap-2">
                  <button
                    className="p-2 rounded-lg hover:bg-slate-50 text-slate-600"
                    aria-label="Edit"
                  >
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(c._id)}
                    className="p-2 rounded-lg hover:bg-red-50 text-red-600"
                    aria-label="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-2xl p-8 border border-dashed border-slate-200 text-center">
            <Calendar className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">
              No content yet
            </h3>
            <p className="text-sm text-slate-500 mb-6">
              Start by creating scheduled posts to populate your calendar.
            </p>
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary-600 to-blue-600 text-white font-semibold"
            >
              <Plus className="h-4 w-4" /> Create Content
            </button>
          </div>
        )}
      </div>

      {/* Create Content Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          />
          <div className="relative z-10 w-full max-w-xl bg-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-slate-900">
                Create New Content
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white text-slate-900"
                  placeholder="Enter content title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Content
                </label>
                <textarea
                  required
                  rows="4"
                  value={formData.content}
                  onChange={(e) =>
                    setFormData({ ...formData, content: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white text-slate-900"
                  placeholder="Write your content..."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Platform
                  </label>
                  <select
                    value={formData.platform}
                    onChange={(e) =>
                      setFormData({ ...formData, platform: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="twitter">Twitter</option>
                    <option value="linkedin">LinkedIn</option>
                    <option value="facebook">Facebook</option>
                    <option value="instagram">Instagram</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Schedule Date
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={formData.scheduleDate}
                    onChange={(e) =>
                      setFormData({ ...formData, scheduleDate: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-primary-600 to-blue-600 text-white font-semibold"
                >
                  {loading ? "Creating..." : "Create Content"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Content;
