import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

export default defineSchema({
  ...authTables,

  users: defineTable({
    name: v.optional(v.string()),
    email: v.optional(v.string()),
    image: v.optional(v.string()),
    emailVerificationTime: v.optional(v.float64()),
    isAnonymous: v.optional(v.boolean()),
    defaultView: v.optional(
      v.union(
        v.literal("all"),
        v.literal("unread"),
        v.literal("favorites"),
        v.literal("archived"),
      ),
    ),
  }),

  links: defineTable({
    url: v.string(),
    title: v.string(),
    description: v.optional(v.string()),
    favicon: v.optional(v.string()),
    ogImage: v.optional(v.string()),
    domain: v.string(),
    tagIds: v.optional(v.array(v.id("tags"))),
    isRead: v.boolean(),
    isArchived: v.boolean(),
    isFavorite: v.boolean(),
    savedAt: v.float64(),
    readAt: v.optional(v.float64()),
    userId: v.id("users"),
    notes: v.optional(v.string()),
  })
    .index("by_user", ["userId"])
    .index("by_user_and_saved", ["userId", "savedAt"])
    .index("by_user_and_read", ["userId", "isRead"])
    .index("by_user_and_archived", ["userId", "isArchived"])
    .index("by_user_and_favorite", ["userId", "isFavorite"])
    .searchIndex("search_title", {
      searchField: "title",
      filterFields: ["userId"],
    }),

  tags: defineTable({
    name: v.string(),
    color: v.string(),
    userId: v.id("users"),
  })
    .index("by_user", ["userId"])
    .index("by_user_and_name", ["userId", "name"]),
});
