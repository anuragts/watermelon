import { v } from "convex/values";
import { query, mutation } from "./_generated/server";
import { getAuthenticatedUser } from "./helpers";

export const getUserTags = query({
  args: {},
  handler: async (ctx) => {
    const user = await getAuthenticatedUser(ctx);

    return await ctx.db
      .query("tags")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();
  },
});

export const createTag = mutation({
  args: {
    name: v.string(),
    color: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await getAuthenticatedUser(ctx);

    const existing = await ctx.db
      .query("tags")
      .withIndex("by_user_and_name", (q) =>
        q.eq("userId", user._id).eq("name", args.name),
      )
      .first();

    if (existing) {
      throw new Error("Tag with this name already exists");
    }

    return await ctx.db.insert("tags", {
      name: args.name,
      color: args.color,
      userId: user._id,
    });
  },
});

export const updateTag = mutation({
  args: {
    tagId: v.id("tags"),
    name: v.optional(v.string()),
    color: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await getAuthenticatedUser(ctx);
    const tag = await ctx.db.get(args.tagId);
    if (!tag || tag.userId !== user._id) {
      throw new Error("Tag not found");
    }

    const updates: Record<string, string> = {};
    if (args.name !== undefined) updates.name = args.name;
    if (args.color !== undefined) updates.color = args.color;

    await ctx.db.patch(args.tagId, updates);
  },
});

export const deleteTag = mutation({
  args: { tagId: v.id("tags") },
  handler: async (ctx, args) => {
    const user = await getAuthenticatedUser(ctx);
    const tag = await ctx.db.get(args.tagId);
    if (!tag || tag.userId !== user._id) {
      throw new Error("Tag not found");
    }

    // Remove tag from all links that reference it
    const links = await ctx.db
      .query("links")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();

    for (const link of links) {
      if (link.tagIds?.includes(args.tagId)) {
        await ctx.db.patch(link._id, {
          tagIds: link.tagIds.filter((id) => id !== args.tagId),
        });
      }
    }

    await ctx.db.delete(args.tagId);
  },
});
