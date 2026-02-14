import { useQuery, useMutation } from "convex/react";
import { api } from "@watermelon/convex/api";
import { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { DEFAULT_TAG_COLOR, TAG_COLORS } from "@watermelon/ui";

export default function TagsScreen() {
  const tags = useQuery(api.tags.getUserTags);
  const createTag = useMutation(api.tags.createTag);
  const deleteTag = useMutation(api.tags.deleteTag);

  const [newTagName, setNewTagName] = useState("");
  const [newTagColor, setNewTagColor] = useState(DEFAULT_TAG_COLOR);
  const [creating, setCreating] = useState(false);

  const handleCreate = async () => {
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
    <View className="flex-1 bg-gray-50 p-4">
      <View className="mb-4 rounded-lg border border-gray-200 bg-white p-4">
        <TextInput
          value={newTagName}
          onChangeText={setNewTagName}
          placeholder="New tag name"
          className="mb-3 rounded-lg border border-gray-300 px-4 py-2 text-base"
        />
        <View className="mb-3 flex-row flex-wrap gap-2">
          {TAG_COLORS.map((c) => (
            <TouchableOpacity
              key={c.value}
              onPress={() => setNewTagColor(c.value)}
              className="h-8 w-8 rounded-full"
              style={{
                backgroundColor: c.value,
                borderWidth: newTagColor === c.value ? 3 : 0,
                borderColor: "#111827",
              }}
            />
          ))}
        </View>
        <TouchableOpacity
          onPress={handleCreate}
          disabled={creating || !newTagName.trim()}
          className="rounded-lg bg-green-600 py-2"
          style={{ opacity: creating || !newTagName.trim() ? 0.6 : 1 }}
        >
          <Text className="text-center font-semibold text-white">
            {creating ? "Creating..." : "Add Tag"}
          </Text>
        </TouchableOpacity>
      </View>

      {tags === undefined ? (
        <ActivityIndicator size="large" color="#16a34a" />
      ) : tags.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-gray-500">No tags yet</Text>
        </View>
      ) : (
        <FlatList
          data={tags}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <View className="mb-2 flex-row items-center justify-between rounded-lg border border-gray-200 bg-white p-3">
              <View className="flex-row items-center gap-3">
                <View
                  className="h-4 w-4 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <Text className="font-medium text-gray-900">{item.name}</Text>
              </View>
              <TouchableOpacity onPress={() => deleteTag({ tagId: item._id })}>
                <Text className="text-sm text-red-500">Delete</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}
