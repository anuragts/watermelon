"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "@watermelon/convex/api";
import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";

export default function SettingsPage() {
  const user = useQuery(api.users.currentUser);
  const stats = useQuery(api.users.getStats);
  const updateProfile = useMutation(api.users.updateProfile);

  const [name, setName] = useState("");
  const [defaultView, setDefaultView] = useState<
    "all" | "unread" | "favorites" | "archived"
  >("all");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name ?? "");
      setDefaultView(user.defaultView ?? "all");
    }
  }, [user]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateProfile({ name, defaultView });
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-3xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        </div>

        <div className="space-y-6">
          <div className="rounded-lg border border-gray-200 bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold">Profile</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  value={user?.email ?? ""}
                  disabled
                  className="mt-1 block w-full rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Default view
                </label>
                <select
                  value={defaultView}
                  onChange={(e) =>
                    setDefaultView(
                      e.target.value as
                        | "all"
                        | "unread"
                        | "favorites"
                        | "archived",
                    )
                  }
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
                >
                  <option value="all">All Links</option>
                  <option value="unread">Unread</option>
                  <option value="favorites">Favorites</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <button
                onClick={handleSave}
                disabled={saving}
                className="rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>

          {stats && (
            <div className="rounded-lg border border-gray-200 bg-white p-6">
              <h2 className="mb-4 text-lg font-semibold">Stats</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">
                    {stats.totalLinks}
                  </p>
                  <p className="text-sm text-gray-500">Total Links</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600">
                    {stats.unreadLinks}
                  </p>
                  <p className="text-sm text-gray-500">Unread</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-yellow-600">
                    {stats.favoriteLinks}
                  </p>
                  <p className="text-sm text-gray-500">Favorites</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-600">
                    {stats.archivedLinks}
                  </p>
                  <p className="text-sm text-gray-500">Archived</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-purple-600">
                    {stats.totalTags}
                  </p>
                  <p className="text-sm text-gray-500">Tags</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">
                    {stats.readLinks}
                  </p>
                  <p className="text-sm text-gray-500">Read</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
