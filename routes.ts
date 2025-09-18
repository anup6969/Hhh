import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertMessageSchema, insertConversationSchema, insertTypingStatusSchema, insertQuizProgressSchema } from "@shared/schema";
import bcrypt from "bcryptjs";

export async function registerRoutes(app: Express): Promise<Server> {
  // User routes
  app.post("/api/users", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(userData);
      res.json(user);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get("/api/users/:firebaseUid", async (req, res) => {
    try {
      const user = await storage.getUserByFirebaseUid(req.params.firebaseUid);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Find user by connection code
  app.get("/api/users/code/:connectionCode", async (req, res) => {
    try {
      const user = await storage.getUserByConnectionCode(req.params.connectionCode);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      // Don't return sensitive information like pinHash
      const { pinHash, ...safeUser } = user;
      res.json(safeUser);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/users/:id/presence", async (req, res) => {
    try {
      const { isOnline } = req.body;
      await storage.updateUserPresence(req.params.id, isOnline);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // PIN verification route
  app.post("/api/users/:firebaseUid/verify-pin", async (req, res) => {
    try {
      const { pin } = req.body;
      const user = await storage.getUserByFirebaseUid(req.params.firebaseUid);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const isValid = await bcrypt.compare(pin, user.pinHash);
      if (!isValid) {
        return res.status(401).json({ message: "Invalid PIN" });
      }

      res.json({ valid: true });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Conversation routes
  app.post("/api/conversations", async (req, res) => {
    try {
      const conversationData = insertConversationSchema.parse(req.body);
      const conversation = await storage.createConversation(conversationData);
      res.json(conversation);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get("/api/conversations/:id", async (req, res) => {
    try {
      const conversation = await storage.getConversation(req.params.id);
      if (!conversation) {
        return res.status(404).json({ message: "Conversation not found" });
      }
      res.json(conversation);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/users/:userId/conversations", async (req, res) => {
    try {
      const conversations = await storage.getUserConversations(req.params.userId);
      res.json(conversations);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Connect users by creating a conversation
  app.post("/api/users/connect", async (req, res) => {
    try {
      const { userId, connectionCode } = req.body;
      
      // Find the user to connect with
      const targetUser = await storage.getUserByConnectionCode(connectionCode);
      if (!targetUser) {
        return res.status(404).json({ message: "User not found with that connection code" });
      }
      
      // Check if user is trying to connect to themselves
      if (targetUser.id === userId) {
        return res.status(400).json({ message: "Cannot connect to yourself" });
      }
      
      // Check if conversation already exists
      const existingConversations = await storage.getUserConversations(userId);
      const existingConversation = existingConversations.find(conv => 
        conv.participants.includes(targetUser.id)
      );
      
      if (existingConversation) {
        return res.json({ conversation: existingConversation, user: { id: targetUser.id, displayName: targetUser.displayName, connectionCode: targetUser.connectionCode, isOnline: targetUser.isOnline, lastSeen: targetUser.lastSeen } });
      }
      
      // Create new conversation
      const conversation = await storage.createConversation({
        participants: [userId, targetUser.id]
      });
      
      res.json({ conversation, user: { id: targetUser.id, displayName: targetUser.displayName, connectionCode: targetUser.connectionCode, isOnline: targetUser.isOnline, lastSeen: targetUser.lastSeen } });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Message routes
  app.post("/api/messages", async (req, res) => {
    try {
      const messageData = insertMessageSchema.parse(req.body);
      const message = await storage.createMessage(messageData);
      res.json(message);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get("/api/conversations/:conversationId/messages", async (req, res) => {
    try {
      const messages = await storage.getConversationMessages(req.params.conversationId);
      res.json(messages);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/messages/:id/read", async (req, res) => {
    try {
      await storage.markMessageAsRead(req.params.id);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/messages/:id", async (req, res) => {
    try {
      await storage.deleteMessage(req.params.id);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Typing status routes
  app.post("/api/typing", async (req, res) => {
    try {
      const typingData = insertTypingStatusSchema.parse(req.body);
      await storage.setTypingStatus(typingData);
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get("/api/conversations/:conversationId/typing", async (req, res) => {
    try {
      const typingUsers = await storage.getTypingUsers(req.params.conversationId);
      res.json(typingUsers);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Quiz progress routes
  app.post("/api/quiz-progress", async (req, res) => {
    try {
      const quizData = insertQuizProgressSchema.parse(req.body);
      const progress = await storage.createQuizProgress(quizData);
      res.json(progress);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get("/api/users/:userId/quiz-progress", async (req, res) => {
    try {
      const progress = await storage.getQuizProgress(req.params.userId);
      res.json(progress);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/quiz-progress/:id", async (req, res) => {
    try {
      const updates = req.body;
      await storage.updateQuizProgress(req.params.id, updates);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Self-destruct message cleanup (called periodically)
  app.post("/api/cleanup-messages", async (req, res) => {
    try {
      await storage.cleanupExpiredMessages();
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
