"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "@watermelon/convex/api";
import { TagBadge } from "./TagBadge";
import type { Id } from "@watermelon/convex/api";

interface LinkCardProps {
  link: {
    _id: Id<"links">;
    url: string;
    title: string;
    description?: string;
    favicon?: string;
    domain: string;
    tagIds?: Id<"tags">[];
    isRead: boolean;
    isArchived: boolean;
    isFavorite: boolean;
    savedAt: number;
  };
}

export function LinkCard({ link }: LinkCardProps) {
  const toggleRead = useMutation(api.links.toggleRead);
  const toggleFavorite = useMutation(api.links.toggleFavorite);
  const toggleArchive = useMutation(api.links.toggleArchive);
  const deleteLink = useMutation(api.links.deleteLink);
  const tags = useQuery(api.tags.getUserTags);

  const linkTags = tags?.filter((t) => link.tagIds?.includes(t._id)) ?? [];
  const timeAgo = getTimeAgo(link.savedAt);

  return (
    <div className="group rounded-lg border border-gray-200 bg-white p-4 transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="min-w-0 flex-1">
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-gray-900 hover:text-green-600"
          >
            {link.title}
          </a>
          <p className="mt-1 text-xs text-gray-500">{link.domain}</p>
          {link.description && (
            <p className="mt-1 line-clamp-2 text-sm text-gray-600">
              {link.description}
            </p>
          )}
          {linkTags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {linkTags.map((tag) => (
                <TagBadge key={tag._id} name={tag.name} color={tag.color} />
              ))}
            </div>
          )}
          <p className="mt-2 text-xs text-gray-400">{timeAgo}</p>
        </div>

        <div className="ml-4 flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
          <button
            onClick={() => toggleFavorite({ linkId: link._id })}
            className={`rounded p-1 text-sm ${link.isFavorite ? "text-yellow-500" : "text-gray-400 hover:text-yellow-500"}`}
            title={link.isFavorite ? "Unfavorite" : "Favorite"}
          >
            {link.isFavorite ? "★" : "☆"}
          </button>
          <button
            onClick={() => toggleRead({ linkId: link._id })}
            className={`rounded p-1 text-sm ${link.isRead ? "text-green-500" : "text-gray-400 hover:text-green-500"}`}
            title={link.isRead ? "Mark unread" : "Mark read"}
          >
            {link.isRead ? "✓" : "○"}
          </button>
          <button
            onClick={() => toggleArchive({ linkId: link._id })}
            className="rounded p-1 text-sm text-gray-400 hover:text-blue-500"
            title={link.isArchived ? "Unarchive" : "Archive"}
          >
            {link.isArchived ? "↩" : "↓"}
          </button>
          <button
            onClick={() => deleteLink({ linkId: link._id })}
            className="rounded p-1 text-sm text-gray-400 hover:text-red-500"
            title="Delete"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}

function getTimeAgo(timestamp: number): string {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}
