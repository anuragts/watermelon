"use client";

import { LinkCard } from "./LinkCard";
import type { Id } from "@watermelon/convex/api";

interface Link {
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
}

interface LinkListProps {
  links: Link[] | undefined;
  emptyMessage?: string;
}

export function LinkList({
  links,
  emptyMessage = "No links found",
}: LinkListProps) {
  if (links === undefined) {
    return (
      <div className="flex justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-green-500 border-t-transparent" />
      </div>
    );
  }

  if (links.length === 0) {
    return (
      <div className="py-12 text-center text-gray-500">{emptyMessage}</div>
    );
  }

  return (
    <div className="space-y-3">
      {links.map((link) => (
        <LinkCard key={link._id} link={link} />
      ))}
    </div>
  );
}
