import { useMutation } from "convex/react";
import { api } from "@watermelon/convex/api";
import { View, Text, TouchableOpacity } from "react-native";
import type { Id } from "@watermelon/convex/api";

interface LinkCardProps {
  link: {
    _id: Id<"links">;
    url: string;
    title: string;
    description?: string;
    domain: string;
    isRead: boolean;
    isFavorite: boolean;
    savedAt: number;
  };
  onPress: () => void;
}

export function LinkCard({ link, onPress }: LinkCardProps) {
  const toggleRead = useMutation(api.links.toggleRead);
  const toggleFavorite = useMutation(api.links.toggleFavorite);

  return (
    <TouchableOpacity
      onPress={onPress}
      className="rounded-lg border border-gray-200 bg-white p-4"
      activeOpacity={0.7}
    >
      <Text className="text-base font-medium text-gray-900" numberOfLines={2}>
        {link.title}
      </Text>
      <Text className="mt-1 text-xs text-gray-500">{link.domain}</Text>
      {link.description ? (
        <Text className="mt-1 text-sm text-gray-600" numberOfLines={2}>
          {link.description}
        </Text>
      ) : null}

      <View className="mt-3 flex-row items-center gap-3">
        <TouchableOpacity
          onPress={() => toggleFavorite({ linkId: link._id })}
          hitSlop={8}
        >
          <Text
            className={link.isFavorite ? "text-yellow-500" : "text-gray-400"}
          >
            {link.isFavorite ? "★" : "☆"}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => toggleRead({ linkId: link._id })}
          hitSlop={8}
        >
          <Text className={link.isRead ? "text-green-500" : "text-gray-400"}>
            {link.isRead ? "✓ Read" : "○ Unread"}
          </Text>
        </TouchableOpacity>
        <Text className="text-xs text-gray-400">
          {getTimeAgo(link.savedAt)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

function getTimeAgo(timestamp: number): string {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}
