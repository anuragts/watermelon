import { useMutation, useQuery } from "convex/react";
import { api } from "@watermelon/convex/api";
import { useAuthActions } from "@convex-dev/auth/react";
import { useState, useEffect } from "react";
import type { Id } from "@watermelon/convex/api";

export function SaveLinkForm() {
  const { signOut } = useAuthActions();
  const saveLink = useMutation(api.links.saveLink);
  const tags = useQuery(api.tags.getUserTags);

  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedTags, setSelectedTags] = useState<Id<"tags">[]>([]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    // Get metadata from current tab
    chrome.runtime.sendMessage(
      { type: "GET_CURRENT_TAB_METADATA" },
      (metadata) => {
        if (metadata) {
          setUrl(metadata.url || "");
          setTitle(metadata.title || "");
          setDescription(metadata.description || "");
        }
      },
    );
  }, []);

  const handleSave = async () => {
    if (!url) return;
    setSaving(true);
    try {
      await saveLink({
        url,
        title: title || url,
        description: description || undefined,
        tagIds: selectedTags.length > 0 ? selectedTags : undefined,
      });
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  const toggleTag = (tagId: Id<"tags">) => {
    setSelectedTags((prev) =>
      prev.includes(tagId)
        ? prev.filter((id) => id !== tagId)
        : [...prev, tagId],
    );
  };

  if (saved) {
    return (
      <div style={{ padding: 24, textAlign: "center" }}>
        <p style={{ fontSize: 32, marginBottom: 8 }}>&#10003;</p>
        <p style={{ fontWeight: "bold", color: "#16a34a" }}>Link saved!</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 16 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <h1 style={{ fontSize: 16, fontWeight: "bold", color: "#16a34a" }}>
          Save Link
        </h1>
        <button
          onClick={() => signOut()}
          style={{
            fontSize: 12,
            color: "#6b7280",
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          Sign out
        </button>
      </div>

      <div style={{ marginBottom: 12 }}>
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="URL"
          style={{
            width: "100%",
            padding: "6px 10px",
            border: "1px solid #d1d5db",
            borderRadius: 6,
            fontSize: 13,
            marginBottom: 8,
          }}
        />
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          style={{
            width: "100%",
            padding: "6px 10px",
            border: "1px solid #d1d5db",
            borderRadius: 6,
            fontSize: 13,
            marginBottom: 8,
          }}
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description (optional)"
          rows={2}
          style={{
            width: "100%",
            padding: "6px 10px",
            border: "1px solid #d1d5db",
            borderRadius: 6,
            fontSize: 13,
            resize: "vertical",
          }}
        />
      </div>

      {tags && tags.length > 0 && (
        <div style={{ marginBottom: 12 }}>
          <p
            style={{
              fontSize: 12,
              color: "#6b7280",
              marginBottom: 4,
            }}
          >
            Tags
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
            {tags.map((tag) => (
              <button
                key={tag._id}
                onClick={() => toggleTag(tag._id)}
                style={{
                  padding: "2px 10px",
                  borderRadius: 12,
                  fontSize: 12,
                  border: "none",
                  cursor: "pointer",
                  backgroundColor: selectedTags.includes(tag._id)
                    ? tag.color
                    : "#f3f4f6",
                  color: selectedTags.includes(tag._id) ? "white" : "#374151",
                }}
              >
                {tag.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={handleSave}
        disabled={saving || !url}
        style={{
          width: "100%",
          padding: "8px 16px",
          backgroundColor: "#16a34a",
          color: "white",
          border: "none",
          borderRadius: 6,
          fontSize: 14,
          cursor: saving ? "not-allowed" : "pointer",
          opacity: saving || !url ? 0.6 : 1,
        }}
      >
        {saving ? "Saving..." : "Save"}
      </button>
    </div>
  );
}
