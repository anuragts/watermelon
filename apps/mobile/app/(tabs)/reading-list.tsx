import { useQuery } from "convex/react";
import { api } from "@watermelon/convex/api";
import { View, Text, FlatList, ActivityIndicator, Linking } from "react-native";
import { LinkCard } from "@/components/LinkCard";

export default function ReadingListScreen() {
  const links = useQuery(api.links.getUserLinks, { filter: "unread" });

  return (
    <View className="flex-1 bg-gray-50">
      {links === undefined ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#16a34a" />
        </View>
      ) : links.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-gray-500">You&apos;re all caught up!</Text>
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
    </View>
  );
}
