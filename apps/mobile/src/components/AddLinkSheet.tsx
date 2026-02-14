import { useMutation, useQuery } from "convex/react";
import { api } from "@watermelon/convex/api";
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import type { Id } from "@watermelon/convex/api";

interface AddLinkSheetProps {
  onClose: () => void;
  initialUrl?: string;
}

export function AddLinkSheet({ onClose, initialUrl = "" }: AddLinkSheetProps) {
  const saveLink = useMutation(api.links.saveLink);
  const tags = useQuery(api.tags.getUserTags);

  const [url, setUrl] = useState(initialUrl);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedTags, setSelectedTags] = useState<Id<"tags">[]>([]);
  const [saving, setSaving] = useState(false);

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
      onClose();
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

  return (
    <View className="flex-1 justify-end bg-black/50">
      <View className="rounded-t-2xl bg-white p-6">
        <View className="mb-4 flex-row items-center justify-between">
          <Text className="text-lg font-bold">Save Link</Text>
          <TouchableOpacity onPress={onClose}>
            <Text className="text-gray-500">Cancel</Text>
          </TouchableOpacity>
        </View>

        <ScrollView>
          <TextInput
            value={url}
            onChangeText={setUrl}
            placeholder="https://example.com"
            keyboardType="url"
            autoCapitalize="none"
            className="mb-3 rounded-lg border border-gray-300 px-4 py-3 text-base"
          />
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="Title"
            className="mb-3 rounded-lg border border-gray-300 px-4 py-3 text-base"
          />
          <TextInput
            value={description}
            onChangeText={setDescription}
            placeholder="Description (optional)"
            multiline
            numberOfLines={2}
            className="mb-3 rounded-lg border border-gray-300 px-4 py-3 text-base"
          />

          {tags && tags.length > 0 && (
            <View className="mb-4">
              <Text className="mb-2 text-sm text-gray-600">Tags</Text>
              <View className="flex-row flex-wrap gap-2">
                {tags.map((tag) => (
                  <TouchableOpacity
                    key={tag._id}
                    onPress={() => toggleTag(tag._id)}
                    className="rounded-full px-3 py-1"
                    style={{
                      backgroundColor: selectedTags.includes(tag._id)
                        ? tag.color
                        : "#f3f4f6",
                    }}
                  >
                    <Text
                      style={{
                        color: selectedTags.includes(tag._id)
                          ? "white"
                          : "#374151",
                        fontSize: 13,
                      }}
                    >
                      {tag.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          <TouchableOpacity
            onPress={handleSave}
            disabled={saving || !url}
            className="rounded-lg bg-green-600 py-3"
            style={{ opacity: saving || !url ? 0.6 : 1 }}
          >
            <Text className="text-center text-base font-semibold text-white">
              {saving ? "Saving..." : "Save Link"}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </View>
  );
}
