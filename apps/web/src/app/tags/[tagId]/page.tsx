"use client";

import { useQuery } from "convex/react";
import { api } from "@watermelon/convex/api";
import { useParams } from "next/navigation";
import { DashboardLayout } from "@/components/DashboardLayout";
import { LinkList } from "@/components/LinkList";
import type { Id } from "@watermelon/convex/api";

export default function TagLinksPage() {
  const params = useParams();
  const tagId = params.tagId as Id<"tags">;

  const links = useQuery(api.links.getLinksByTag, { tagId });
  const tags = useQuery(api.tags.getUserTags);
  const tag = tags?.find((t) => t._id === tagId);

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-3xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            {tag ? (
              <span className="flex items-center gap-2">
                <span
                  className="inline-block h-4 w-4 rounded-full"
                  style={{ backgroundColor: tag.color }}
                />
                {tag.name}
              </span>
            ) : (
              "Tag"
            )}
          </h1>
        </div>

        <LinkList links={links} emptyMessage="No links with this tag" />
      </div>
    </DashboardLayout>
  );
}
