"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "@watermelon/convex/api";
import { useState } from "react";
import Link from "next/link";
import { DashboardLayout } from "@/components/DashboardLayout";
import { TAG_COLORS, DEFAULT_TAG_COLOR } from "@watermelon/ui";

export default function TagsPage() {
  const tags = useQuery(api.tags.getUserTags);
  const createTag = useMutation(api.tags.createTag);
  const deleteTag = useMutation(api.tags.deleteTag);

  const [newTagName, setNewTagName] = useState("");
  const [newTagColor, setNewTagColor] = useState(DEFAULT_TAG_COLOR);
  const [creating, setCreating] = useState(false);

  const handleCreateTag = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTagName.trim()) return;
    setCreating(true);
    try {
      await createTag({ name: newTagName.trim(), color: newTagColor });
      setNewTagName("");
      setNewTagColor(DEFAULT_TAG_COLOR);
    } finally {
      setCreating(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-3xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Tags</h1>
          <p className="mt-1 text-sm text-gray-500">
            Organize your links with tags
          </p>
        </div>

        <form
          onSubmit={handleCreateTag}
          className="mb-6 flex items-end gap-3 rounded-lg border border-gray-200 bg-white p-4"
        >
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700">
              Tag name
            </label>
            <input
              type="text"
              value={newTagName}
              onChange={(e) => setNewTagName(e.target.value)}
              placeholder="e.g., Tech, Design, Read Later"
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Color
            </label>
            <div className="mt-1 flex gap-1">
              {TAG_COLORS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setNewTagColor(c.value)}
                  className={`h-8 w-8 rounded-full border-2 ${
                    newTagColor === c.value
                      ? "border-gray-900"
                      : "border-transparent"
                  }`}
                  style={{ backgroundColor: c.value }}
                  title={c.name}
                />
              ))}
            </div>
          </div>
          <button
            type="submit"
            disabled={creating || !newTagName.trim()}
            className="rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50"
          >
            Add Tag
          </button>
        </form>

        {tags === undefined ? (
          <div className="flex justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-green-500 border-t-transparent" />
          </div>
        ) : tags.length === 0 ? (
          <div className="py-12 text-center text-gray-500">
            No tags yet. Create your first tag above!
          </div>
        ) : (
          <div className="space-y-2">
            {tags.map((tag) => (
              <div
                key={tag._id}
                className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-3"
              >
                <Link
                  href={`/tags/${tag._id}`}
                  className="flex items-center gap-3 hover:opacity-75"
                >
                  <div
                    className="h-4 w-4 rounded-full"
                    style={{ backgroundColor: tag.color }}
                  />
                  <span className="font-medium text-gray-900">{tag.name}</span>
                </Link>
                <button
                  onClick={() => deleteTag({ tagId: tag._id })}
                  className="text-sm text-gray-400 hover:text-red-500"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
