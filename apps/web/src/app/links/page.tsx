"use client";

import { useQuery } from "convex/react";
import { api } from "@watermelon/convex/api";
import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { LinkList } from "@/components/LinkList";
import { SearchBar } from "@/components/SearchBar";
import { AddLinkDialog } from "@/components/AddLinkDialog";

export default function LinksPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddDialog, setShowAddDialog] = useState(false);

  const allLinks = useQuery(api.links.getUserLinks, { filter: "all" });
  const searchResults = useQuery(
    api.links.searchLinks,
    searchTerm.length > 0 ? { searchTerm } : "skip",
  );

  const links = searchTerm.length > 0 ? searchResults : allLinks;

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">All Links</h1>
          <button
            onClick={() => setShowAddDialog(true)}
            className="rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
          >
            + Add Link
          </button>
        </div>

        <div className="mb-6">
          <SearchBar onSearch={setSearchTerm} />
        </div>

        <LinkList
          links={links}
          emptyMessage={
            searchTerm
              ? "No links match your search"
              : "No links saved yet. Add your first link!"
          }
        />

        <AddLinkDialog
          open={showAddDialog}
          onClose={() => setShowAddDialog(false)}
        />
      </div>
    </DashboardLayout>
  );
}
