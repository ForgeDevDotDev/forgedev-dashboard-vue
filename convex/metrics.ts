import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const create = mutation({
  args: {
    clientId: v.id("users"),
    sprintNumber: v.number(),
    codeQuality: v.number(),
    velocity: v.number(),
    iterationQuality: v.number(),
    communication: v.number(),
    notes: v.optional(v.string()),
    recordedAt: v.number(),
    recordedBy: v.id("users"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("metrics", args);
  },
});

export const getAll = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("metrics")
      .order("desc")           
      .collect();
  },
});

export const getByClient = query({
  args: {
    clientId: v.id("users"),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("metrics")
      .withIndex("by_client", (q) => q.eq("clientId", args.clientId)) 
      .order("desc")
      .collect();
  },
});

export const update = mutation({
  args: {
    id: v.id("metrics"),
    codeQuality: v.optional(v.number()),
    velocity: v.optional(v.number()),
    iterationQuality: v.optional(v.number()),
    communication: v.optional(v.number()),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...fields } = args;

    const existing = await ctx.db.get(id);
    if (!existing) {
      throw new Error("Metric not found");
    }

    return await ctx.db.patch(id, fields);
  },
});

export const remove = mutation({
  args: {
    id: v.id("metrics"),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db.get(args.id);
    if (!existing) {
      throw new Error("Metric not found");
    }

    await ctx.db.delete(args.id);
    return { success: true };
  },
});