import { v } from "convex/values";
import { query, mutation } from "./_generated/server";
import { getAuthenticatedUser } from "./helpers";

export const currentUser = query({
  args: {},
  handler: async (ctx) => {
    const user = await getAuthenticatedUser(ctx);
    return user;
  },
});

export const updateProfile = mutation({
  args: {
    name: v.optional(v.string()),
    defaultView: v.optional(
      v.union(
        v.literal("all"),
        v.literal("unread"),
        v.literal("favorites"),
        v.literal("archived"),
      ),
    ),
  },
  handler: async (ctx, args) => {
    const user = await getAuthenticatedUser(ctx);

    const updates: Record<string, string | undefined> = {};
    if (args.name !== undefined) updates.name = args.name;
    if (args.defaultView !== undefined) updates.defaultView = args.defaultView;

    await ctx.db.patch(user._id, updates);
  },
});

export const getStats = query({
  args: {},
  handler: async (ctx) => {
    const user = await getAuthenticatedUser(ctx);

    const links = await ctx.db
      .query("links")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();

    const tags = await ctx.db
      .query("tags")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();

    return {
      totalLinks: links.length,
      unreadLinks: links.filter((l) => !l.isRead).length,
      readLinks: links.filter((l) => l.isRead).length,
      favoriteLinks: links.filter((l) => l.isFavorite).length,
      archivedLinks: links.filter((l) => l.isArchived).length,
      totalTags: tags.length,
    };
  },
});
