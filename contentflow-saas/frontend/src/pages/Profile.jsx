import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { User, Check, Trash2, Download } from "lucide-react";

const Profile = () => {
  const { user, updateProfile } = useAuth();

  const [formData, setFormData] = useState({
    name: user?.name || "",
    company: user?.company || "",
    settings: user?.settings || {
      emailNotifications: true,
      darkMode: false,
    },
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    // keep form in sync if user loads/changes
    setFormData({
      name: user?.name || "",
      company: user?.company || "",
      settings: user?.settings || { emailNotifications: true, darkMode: false },
    });
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    await updateProfile(formData);
    setSaving(false);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSettingsChange = (key, value) => {
    setFormData((prev) => ({
      ...prev,
      settings: { ...prev.settings, [key]: value },
    }));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
          <User className="h-6 w-6 text-primary-600" /> Profile
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Manage your account details and preferences
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {/* Left: Personal Info */}
        <div className="md:col-span-2 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Personal Information
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Full name
              </label>
              <input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-200 px-4 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div>
              <label
                htmlFor="company"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Company
              </label>
              <input
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-200 px-4 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={user?.email || ""}
                disabled
                className="w-full rounded-lg border border-slate-100 px-4 py-2 bg-slate-50 text-slate-600 cursor-not-allowed"
              />
              <p className="text-xs text-slate-400 mt-1">
                Email address cannot be changed from the dashboard.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-gradient-to-r from-primary-600 to-blue-600 text-white font-semibold hover:brightness-105 disabled:opacity-60"
              >
                {saving ? (
                  "Saving..."
                ) : (
                  <>
                    <Check className="h-4 w-4" /> Update profile
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() =>
                  setFormData({
                    name: user?.name || "",
                    company: user?.company || "",
                    settings: user?.settings || {
                      emailNotifications: true,
                      darkMode: false,
                    },
                  })
                }
                className="px-4 py-2 rounded-lg border border-slate-200 text-slate-700 bg-white hover:bg-slate-50"
              >
                Reset
              </button>
            </div>
          </form>
        </div>

        {/* Right: Settings & Actions */}
        <aside className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Settings
          </h2>

          <div className="space-y-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-900">
                  Email notifications
                </p>
                <p className="text-sm text-slate-500">
                  Receive important updates and reports by email.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleSettingsChange(
                    "emailNotifications",
                    !formData.settings.emailNotifications
                  )
                }
                aria-pressed={formData.settings.emailNotifications}
                className={`${
                  formData.settings.emailNotifications
                    ? "bg-primary-600"
                    : "bg-slate-200"
                } relative inline-flex h-6 w-11 items-center rounded-full transition-colors`}
              >
                <span
                  className={`${
                    formData.settings.emailNotifications
                      ? "translate-x-5"
                      : "translate-x-0"
                  } inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform`}
                />
              </button>
            </div>

            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-900">Dark mode</p>
                <p className="text-sm text-slate-500">
                  Enable dark theme for the dashboard UI.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleSettingsChange("darkMode", !formData.settings.darkMode)
                }
                aria-pressed={formData.settings.darkMode}
                className={`${
                  formData.settings.darkMode ? "bg-primary-600" : "bg-slate-200"
                } relative inline-flex h-6 w-11 items-center rounded-full transition-colors`}
              >
                <span
                  className={`${
                    formData.settings.darkMode
                      ? "translate-x-5"
                      : "translate-x-0"
                  } inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform`}
                />
              </button>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-100">
            <h3 className="text-sm font-medium text-slate-900 mb-3">
              Account Actions
            </h3>

            <div className="space-y-3">
              <button
                type="button"
                className="w-full flex items-center justify-between gap-3 px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50"
              >
                <span className="flex items-center gap-2">
                  <Download className="h-4 w-4 text-slate-500" /> Download my
                  data
                </span>
                <ChevronRightIcon className="h-4 w-4 text-slate-400" />
              </button>

              <button
                type="button"
                className="w-full flex items-center justify-between gap-3 px-4 py-2 rounded-lg border border-red-100 bg-red-50 text-red-600 hover:bg-red-100"
              >
                <span className="flex items-center gap-2">
                  <Trash2 className="h-4 w-4" /> Delete account
                </span>
                <ChevronRightIcon className="h-4 w-4 text-red-400" />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

/* small local helper icon for consistent chevron (keeps lucide usage simple) */
const ChevronRightIcon = ({ className = "h-4 w-4" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 18l6-6-6-6" />
  </svg>
);

export default Profile;
