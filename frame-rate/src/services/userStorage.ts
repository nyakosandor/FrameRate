import type { StoredUser } from '../interfaces/IUser';

/**
 * Service for managing user data in localStorage
 * Handles all CRUD operations for users
 */
export class UserStorage {
  private static readonly USERS_KEY = 'framerate_users';
  private static readonly CURRENT_USER_KEY = 'framerate_current_user';

  /**
   * Get all registered users from localStorage
   */
  static getAll(): StoredUser[] {
    const users = localStorage.getItem(this.USERS_KEY);
    return users ? JSON.parse(users) : [];
  }

  /**
   * Save users array to localStorage
   */
  static saveAll(users: StoredUser[]): void {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  }

  /**
   * Find a user by email
   */
  static findByEmail(email: string): StoredUser | undefined {
    return this.getAll().find(u => u.email === email);
  }

  /**
   * Check if a user with given email exists
   */
  static exists(email: string): boolean {
    return this.getAll().some(u => u.email === email);
  }

  /**
   * Add a new user to storage
   */
  static add(user: StoredUser): void {
    const users = this.getAll();
    this.saveAll([...users, user]);
  }

  /**
   * Get currently logged-in user from session
   */
  static getCurrentUser(): StoredUser | null {
    const stored = localStorage.getItem(this.CURRENT_USER_KEY);
    return stored ? JSON.parse(stored) : null;
  }

  /**
   * Save current user session
   */
  static setCurrentUser(user: Omit<StoredUser, 'password'>): void {
    localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(user));
  }

  /**
   * Clear current user session
   */
  static clearCurrentUser(): void {
    localStorage.removeItem(this.CURRENT_USER_KEY);
  }

  /**
   * Clear all user data (for testing/debugging)
   */
  static clearAll(): void {
    localStorage.removeItem(this.USERS_KEY);
    localStorage.removeItem(this.CURRENT_USER_KEY);
  }
}

