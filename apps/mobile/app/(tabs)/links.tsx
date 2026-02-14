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
  Linking,
  Modal,
} from "react-native";
import { LinkCard } from "@/components/LinkCard";
import { AddLinkSheet } from "@/components/AddLinkSheet";

export default function LinksScreen() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddSheet, setShowAddSheet] = useState(false);

  const allLinks = useQuery(api.links.getUserLinks, { filter: "all" });
  const searchResults = useQuery(
    api.links.searchLinks,
    searchTerm.length > 0 ? { searchTerm } : "skip",
  );

  const links = searchTerm.length > 0 ? searchResults : allLinks;

  return (
    <View className="flex-1 bg-gray-50">
      <View className="px-4 pt-4">
        <View className="mb-4 flex-row items-center gap-2">
          <TextInput
            value={searchTerm}
            onChangeText={setSearchTerm}
            placeholder="Search links..."
            className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2 text-base"
          />
          <TouchableOpacity
            onPress={() => setShowAddSheet(true)}
            className="rounded-lg bg-green-600 px-4 py-2"
          >
            <Text className="font-semibold text-white">+</Text>
          </TouchableOpacity>
        </View>
      </View>

      {links === undefined ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#16a34a" />
        </View>
      ) : links.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-gray-500">
            {searchTerm ? "No results" : "No links saved yet"}
          </Text>
        </View>
      ) : (
        <FlatList
          data={links}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <LinkCard link={item} onPress={() => Linking.openURL(item.url)} />
          )}
          contentContainerStyle={{ padding: 16, gap: 12 }}
        />
      )}

      <Modal visible={showAddSheet} animationType="slide" transparent>
        <AddLinkSheet onClose={() => setShowAddSheet(false)} />
      </Modal>
    </View>
  );
}
