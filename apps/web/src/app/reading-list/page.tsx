"use client";

import { useQuery } from "convex/react";
import { api } from "@watermelon/convex/api";
import { DashboardLayout } from "@/components/DashboardLayout";
import { LinkList } from "@/components/LinkList";

export default function ReadingListPage() {
  const links = useQuery(api.links.getUserLinks, { filter: "unread" });

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-3xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Reading List</h1>
          <p className="mt-1 text-sm text-gray-500">
            Links you haven&apos;t read yet
          </p>
        </div>

        <LinkList links={links} emptyMessage="You're all caught up!" />
      </div>
    </DashboardLayout>
  );
}
