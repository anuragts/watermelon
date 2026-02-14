"use client";

import { useQuery } from "convex/react";
import { api } from "@watermelon/convex/api";
import { DashboardLayout } from "@/components/DashboardLayout";
import { LinkList } from "@/components/LinkList";

export default function ArchivePage() {
  const links = useQuery(api.links.getUserLinks, { filter: "archived" });

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-3xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Archive</h1>
          <p className="mt-1 text-sm text-gray-500">
            Links you&apos;ve archived
          </p>
        </div>

        <LinkList links={links} emptyMessage="No archived links" />
      </div>
    </DashboardLayout>
  );
}
