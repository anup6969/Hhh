import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firebaseUid: text("firebase_uid").notNull().unique(),
  email: text("email").notNull(),
  displayName: text("display_name"),
  connectionCode: varchar("connection_code", { length: 8 }).notNull().unique(),
  pinHash: text("pin_hash").notNull(),
  publicKey: text("public_key").notNull(),
  isOnline: boolean("is_online").default(false),
  lastSeen: timestamp("last_seen").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  senderId: varchar("sender_id").notNull().references(() => users.id),
  recipientId: varchar("recipient_id").notNull().references(() => users.id),
  encryptedContent: text("encrypted_content").notNull(),
  messageType: text("message_type").default("text"),
  selfDestructAt: timestamp("self_destruct_at"),
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const conversations = pgTable("conversations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  participants: json("participants").$type<string[]>().notNull(),
  lastMessageId: varchar("last_message_id").references(() => messages.id),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const typingStatus = pgTable("typing_status", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  conversationId: varchar("conversation_id").notNull().references(() => conversations.id),
  isTyping: boolean("is_typing").default(false),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const quizProgress = pgTable("quiz_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  currentQuestion: varchar("current_question").default("1"),
  correctAnswers: varchar("correct_answers").default("0"),
  wrongAnswers: varchar("wrong_answers").default("0"),
  streak: varchar("streak").default("0"),
  completedQuestions: json("completed_questions").$type<string[]>().default([]),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  connectionCode: true,
  createdAt: true,
});

export const insertMessageSchema = createInsertSchema(messages).omit({
  id: true,
  createdAt: true,
});

export const insertConversationSchema = createInsertSchema(conversations).omit({
  id: true,
  updatedAt: true,
});

export const insertTypingStatusSchema = createInsertSchema(typingStatus).omit({
  id: true,
  updatedAt: true,
});

export const insertQuizProgressSchema = createInsertSchema(quizProgress).omit({
  id: true,
  updatedAt: true,
});

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type Conversation = typeof conversations.$inferSelect;
export type InsertConversation = z.infer<typeof insertConversationSchema>;
export type TypingStatus = typeof typingStatus.$inferSelect;
export type InsertTypingStatus = z.infer<typeof insertTypingStatusSchema>;
export type QuizProgress = typeof quizProgress.$inferSelect;
export type InsertQuizProgress = z.infer<typeof insertQuizProgressSchema>;
