import { v } from "convex/values";
import { query, mutation } from "./_generated/server";
import { getAuthenticatedUser, extractDomain } from "./helpers";

export const getUserLinks = query({
  args: {
    filter: v.union(
      v.literal("all"),
      v.literal("unread"),
      v.literal("read"),
      v.literal("favorites"),
      v.literal("archived"),
    ),
  },
  handler: async (ctx, args) => {
    const user = await getAuthenticatedUser(ctx);

    let links;
    switch (args.filter) {
      case "unread":
        links = await ctx.db
          .query("links")
          .withIndex("by_user_and_read", (q) =>
            q.eq("userId", user._id).eq("isRead", false),
          )
          .collect();
        break;
      case "read":
        links = await ctx.db
          .query("links")
          .withIndex("by_user_and_read", (q) =>
            q.eq("userId", user._id).eq("isRead", true),
          )
          .collect();
        break;
      case "favorites":
        links = await ctx.db
          .query("links")
          .withIndex("by_user_and_favorite", (q) =>
            q.eq("userId", user._id).eq("isFavorite", true),
          )
          .collect();
        break;
      case "archived":
        links = await ctx.db
          .query("links")
          .withIndex("by_user_and_archived", (q) =>
            q.eq("userId", user._id).eq("isArchived", true),
          )
          .collect();
        break;
      default:
        links = await ctx.db
          .query("links")
          .withIndex("by_user", (q) => q.eq("userId", user._id))
          .collect();
        break;
    }

    return links.sort((a, b) => b.savedAt - a.savedAt);
  },
});

export const searchLinks = query({
  args: {
    searchTerm: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await getAuthenticatedUser(ctx);

    const results = await ctx.db
      .query("links")
      .withSearchIndex("search_title", (q) =>
        q.search("title", args.searchTerm).eq("userId", user._id),
      )
      .collect();

    return results;
  },
});

export const getLinksByTag = query({
  args: {
    tagId: v.id("tags"),
  },
  handler: async (ctx, args) => {
    const user = await getAuthenticatedUser(ctx);

    const allLinks = await ctx.db
      .query("links")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();

    return allLinks
      .filter((link) => link.tagIds?.includes(args.tagId))
      .sort((a, b) => b.savedAt - a.savedAt);
  },
});

export const saveLink = mutation({
  args: {
    url: v.string(),
    title: v.string(),
    description: v.optional(v.string()),
    favicon: v.optional(v.string()),
    ogImage: v.optional(v.string()),
    tagIds: v.optional(v.array(v.id("tags"))),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await getAuthenticatedUser(ctx);

    const linkId = await ctx.db.insert("links", {
      url: args.url,
      title: args.title,
      description: args.description,
      favicon: args.favicon,
      ogImage: args.ogImage,
      domain: extractDomain(args.url),
      tagIds: args.tagIds,
      isRead: false,
      isArchived: false,
      isFavorite: false,
      savedAt: Date.now(),
      userId: user._id,
      notes: args.notes,
    });

    return linkId;
  },
});

export const updateLink = mutation({
  args: {
    linkId: v.id("links"),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    tagIds: v.optional(v.array(v.id("tags"))),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await getAuthenticatedUser(ctx);
    const link = await ctx.db.get(args.linkId);
    if (!link || link.userId !== user._id) {
      throw new Error("Link not found");
    }

    const { linkId, ...updates } = args;
    const filteredUpdates = Object.fromEntries(
      Object.entries(updates).filter(([_, v]) => v !== undefined),
    );

    await ctx.db.patch(linkId, filteredUpdates);
  },
});

export const toggleRead = mutation({
  args: { linkId: v.id("links") },
  handler: async (ctx, args) => {
    const user = await getAuthenticatedUser(ctx);
    const link = await ctx.db.get(args.linkId);
    if (!link || link.userId !== user._id) {
      throw new Error("Link not found");
    }

    await ctx.db.patch(args.linkId, {
      isRead: !link.isRead,
      readAt: !link.isRead ? Date.now() : undefined,
    });
  },
});

export const toggleArchive = mutation({
  args: { linkId: v.id("links") },
  handler: async (ctx, args) => {
    const user = await getAuthenticatedUser(ctx);
    const link = await ctx.db.get(args.linkId);
    if (!link || link.userId !== user._id) {
      throw new Error("Link not found");
    }

    await ctx.db.patch(args.linkId, {
      isArchived: !link.isArchived,
    });
  },
});

export const toggleFavorite = mutation({
  args: { linkId: v.id("links") },
  handler: async (ctx, args) => {
    const user = await getAuthenticatedUser(ctx);
    const link = await ctx.db.get(args.linkId);
    if (!link || link.userId !== user._id) {
      throw new Error("Link not found");
    }

    await ctx.db.patch(args.linkId, {
      isFavorite: !link.isFavorite,
    });
  },
});

export const deleteLink = mutation({
  args: { linkId: v.id("links") },
  handler: async (ctx, args) => {
    const user = await getAuthenticatedUser(ctx);
    const link = await ctx.db.get(args.linkId);
    if (!link || link.userId !== user._id) {
      throw new Error("Link not found");
    }

    await ctx.db.delete(args.linkId);
  },
});
