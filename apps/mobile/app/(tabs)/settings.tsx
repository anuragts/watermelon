import { useQuery, useMutation } from "convex/react";
import { api } from "@watermelon/convex/api";
import { useAuthActions } from "@convex-dev/auth/react";
import { useRouter } from "expo-router";
import { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";

export default function SettingsScreen() {
  const { signOut } = useAuthActions();
  const router = useRouter();
  const user = useQuery(api.users.currentUser);
  const stats = useQuery(api.users.getStats);
  const updateProfile = useMutation(api.users.updateProfile);

  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user?.name) setName(user.name);
  }, [user]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateProfile({ name });
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    router.replace("/(auth)/sign-in");
  };

  return (
    <View className="flex-1 bg-gray-50 p-4">
      <View className="mb-4 rounded-lg border border-gray-200 bg-white p-4">
        <Text className="mb-3 text-lg font-semibold">Profile</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Your name"
          className="mb-3 rounded-lg border border-gray-300 px-4 py-2 text-base"
        />
        <Text className="mb-3 text-sm text-gray-500">{user?.email}</Text>
        <TouchableOpacity
          onPress={handleSave}
          disabled={saving}
          className="rounded-lg bg-green-600 py-2"
          style={{ opacity: saving ? 0.6 : 1 }}
        >
          <Text className="text-center font-semibold text-white">
            {saving ? "Saving..." : "Save"}
          </Text>
        </TouchableOpacity>
      </View>

      {stats && (
        <View className="mb-4 rounded-lg border border-gray-200 bg-white p-4">
          <Text className="mb-3 text-lg font-semibold">Stats</Text>
          <View className="flex-row flex-wrap gap-4">
            <View className="items-center">
              <Text className="text-xl font-bold text-green-600">
                {stats.totalLinks}
              </Text>
              <Text className="text-xs text-gray-500">Total</Text>
            </View>
            <View className="items-center">
              <Text className="text-xl font-bold text-blue-600">
                {stats.unreadLinks}
              </Text>
              <Text className="text-xs text-gray-500">Unread</Text>
            </View>
            <View className="items-center">
              <Text className="text-xl font-bold text-yellow-600">
                {stats.favoriteLinks}
              </Text>
              <Text className="text-xs text-gray-500">Favorites</Text>
            </View>
            <View className="items-center">
              <Text className="text-xl font-bold text-purple-600">
                {stats.totalTags}
              </Text>
              <Text className="text-xs text-gray-500">Tags</Text>
            </View>
          </View>
        </View>
      )}

      <TouchableOpacity
        onPress={handleSignOut}
        className="rounded-lg border border-red-300 bg-white py-3"
      >
        <Text className="text-center font-semibold text-red-600">Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
}
