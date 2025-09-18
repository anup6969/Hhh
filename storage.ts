import { 
  type User, 
  type InsertUser, 
  type Message, 
  type InsertMessage,
  type Conversation,
  type InsertConversation,
  type TypingStatus,
  type InsertTypingStatus,
  type QuizProgress,
  type InsertQuizProgress
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  createUser(user: InsertUser): Promise<User>;
  getUser(id: string): Promise<User | undefined>;
  getUserByFirebaseUid(firebaseUid: string): Promise<User | undefined>;
  getUserByConnectionCode(connectionCode: string): Promise<User | undefined>;
  updateUserPresence(userId: string, isOnline: boolean): Promise<void>;

  // Conversation operations
  createConversation(conversation: InsertConversation): Promise<Conversation>;
  getConversation(id: string): Promise<Conversation | undefined>;
  getUserConversations(userId: string): Promise<Conversation[]>;

  // Message operations
  createMessage(message: InsertMessage): Promise<Message>;
  getConversationMessages(conversationId: string): Promise<Message[]>;
  markMessageAsRead(messageId: string): Promise<void>;
  deleteMessage(messageId: string): Promise<void>;
  cleanupExpiredMessages(): Promise<void>;

  // Typing status operations
  setTypingStatus(typingStatus: InsertTypingStatus): Promise<void>;
  getTypingUsers(conversationId: string): Promise<string[]>;

  // Quiz progress operations
  createQuizProgress(progress: InsertQuizProgress): Promise<QuizProgress>;
  getQuizProgress(userId: string): Promise<QuizProgress | undefined>;
  updateQuizProgress(id: string, updates: Partial<QuizProgress>): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private conversations: Map<string, Conversation>;
  private messages: Map<string, Message>;
  private typingStatus: Map<string, TypingStatus>;
  private quizProgress: Map<string, QuizProgress>;

  constructor() {
    this.users = new Map();
    this.conversations = new Map();
    this.messages = new Map();
    this.typingStatus = new Map();
    this.quizProgress = new Map();
  }

  // User operations
  // Helper function to generate unique connection code
  private generateConnectionCode(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 8; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }

  private isConnectionCodeUnique(code: string): boolean {
    return !Array.from(this.users.values()).some(user => user.connectionCode === code);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    
    // Generate unique connection code
    let connectionCode = this.generateConnectionCode();
    while (!this.isConnectionCodeUnique(connectionCode)) {
      connectionCode = this.generateConnectionCode();
    }
    
    const user: User = {
      ...insertUser,
      id,
      connectionCode,
      isOnline: false,
      lastSeen: new Date(),
      createdAt: new Date(),
      displayName: insertUser.displayName || null,
    };
    this.users.set(id, user);
    return user;
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByFirebaseUid(firebaseUid: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.firebaseUid === firebaseUid
    );
  }

  async getUserByConnectionCode(connectionCode: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.connectionCode === connectionCode
    );
  }

  async updateUserPresence(userId: string, isOnline: boolean): Promise<void> {
    const user = this.users.get(userId);
    if (user) {
      user.isOnline = isOnline;
      user.lastSeen = new Date();
      this.users.set(userId, user);
    }
  }

  // Conversation operations
  async createConversation(insertConversation: InsertConversation): Promise<Conversation> {
    const id = randomUUID();
    const conversation: Conversation = {
      ...insertConversation,
      id,
      participants: [...insertConversation.participants],
      lastMessageId: null,
      updatedAt: new Date(),
    };
    this.conversations.set(id, conversation);
    return conversation;
  }

  async getConversation(id: string): Promise<Conversation | undefined> {
    return this.conversations.get(id);
  }

  async getUserConversations(userId: string): Promise<Conversation[]> {
    return Array.from(this.conversations.values()).filter(
      (conversation) => conversation.participants.includes(userId)
    );
  }

  // Message operations
  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = randomUUID();
    const message: Message = {
      ...insertMessage,
      id,
      isRead: false,
      createdAt: new Date(),
      messageType: insertMessage.messageType || null,
      selfDestructAt: insertMessage.selfDestructAt || null,
    };
    this.messages.set(id, message);

    // Update conversation's last message
    const conversations = Array.from(this.conversations.values());
    const conversation = conversations.find(c => 
      c.participants.includes(message.senderId) && c.participants.includes(message.recipientId)
    );
    
    if (conversation) {
      conversation.lastMessageId = id;
      conversation.updatedAt = new Date();
      this.conversations.set(conversation.id, conversation);
    }

    return message;
  }

  async getConversationMessages(conversationId: string): Promise<Message[]> {
    const conversation = this.conversations.get(conversationId);
    if (!conversation) return [];

    return Array.from(this.messages.values())
      .filter(message => 
        (conversation.participants.includes(message.senderId) && 
         conversation.participants.includes(message.recipientId))
      )
      .sort((a, b) => (a.createdAt?.getTime() || 0) - (b.createdAt?.getTime() || 0));
  }

  async markMessageAsRead(messageId: string): Promise<void> {
    const message = this.messages.get(messageId);
    if (message) {
      message.isRead = true;
      this.messages.set(messageId, message);
    }
  }

  async deleteMessage(messageId: string): Promise<void> {
    this.messages.delete(messageId);
  }

  async cleanupExpiredMessages(): Promise<void> {
    const now = new Date();
    for (const [id, message] of Array.from(this.messages.entries())) {
      if (message.selfDestructAt && message.selfDestructAt <= now) {
        this.messages.delete(id);
      }
    }
  }

  // Typing status operations
  async setTypingStatus(insertTypingStatus: InsertTypingStatus): Promise<void> {
    const id = `${insertTypingStatus.conversationId}_${insertTypingStatus.userId}`;
    const typingStatus: TypingStatus = {
      ...insertTypingStatus,
      id,
      updatedAt: new Date(),
      isTyping: insertTypingStatus.isTyping || false,
    };
    this.typingStatus.set(id, typingStatus);

    // Clean up old typing statuses (older than 10 seconds)
    const tenSecondsAgo = new Date(Date.now() - 10000);
    for (const [key, status] of Array.from(this.typingStatus.entries())) {
      if ((status.updatedAt || new Date()) < tenSecondsAgo || !status.isTyping) {
        this.typingStatus.delete(key);
      }
    }
  }

  async getTypingUsers(conversationId: string): Promise<string[]> {
    const fiveSecondsAgo = new Date(Date.now() - 5000);
    return Array.from(this.typingStatus.values())
      .filter(status => 
        status.conversationId === conversationId && 
        status.isTyping && 
        (status.updatedAt || new Date()) > fiveSecondsAgo
      )
      .map(status => status.userId);
  }

  // Quiz progress operations
  async createQuizProgress(insertProgress: InsertQuizProgress): Promise<QuizProgress> {
    const id = randomUUID();
    const progress: QuizProgress = {
      ...insertProgress,
      id,
      updatedAt: new Date(),
      currentQuestion: insertProgress.currentQuestion || null,
      correctAnswers: insertProgress.correctAnswers || null,
      wrongAnswers: insertProgress.wrongAnswers || null,
      streak: insertProgress.streak || null,
      completedQuestions: insertProgress.completedQuestions ? [...insertProgress.completedQuestions] : null,
    };
    this.quizProgress.set(id, progress);
    return progress;
  }

  async getQuizProgress(userId: string): Promise<QuizProgress | undefined> {
    return Array.from(this.quizProgress.values()).find(
      (progress) => progress.userId === userId
    );
  }

  async updateQuizProgress(id: string, updates: Partial<QuizProgress>): Promise<void> {
    const progress = this.quizProgress.get(id);
    if (progress) {
      Object.assign(progress, updates, { updatedAt: new Date() });
      this.quizProgress.set(id, progress);
    }
  }
}

export const storage = new MemStorage();
