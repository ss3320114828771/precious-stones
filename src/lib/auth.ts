import { randomBytes, scrypt, timingSafeEqual } from 'crypto';
import { cookies } from 'next/headers';
import { prisma } from './db';

const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000; // 7 days

/**
 * Hash a password using scrypt
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString('hex');
  return new Promise((resolve, reject) => {
    scrypt(password, salt, 64, (err, derivedKey) => {
      if (err) reject(err);
      resolve(`${salt}:${derivedKey.toString('hex')}`);
    });
  });
}

/**
 * Verify a password against its hash
 */
export async function verifyPassword(password: string, hashed: string): Promise<boolean> {
  const [salt, key] = hashed.split(':');
  return new Promise((resolve, reject) => {
    scrypt(password, salt, 64, (err, derivedKey) => {
      if (err) reject(err);
      const expected = Buffer.from(key, 'hex');
      const actual = derivedKey;
      resolve(timingSafeEqual(expected, actual));
    });
  });
}

/**
 * Create a new session for a user
 */
export async function createSession(userId: string): Promise<string> {
  const token = randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + SESSION_DURATION);
  
  await prisma.session.create({
    data: {
      token,
      userId,
      expiresAt,
    },
  });
  
  const cookieStore = await cookies();
  cookieStore.set('session_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    expires: expiresAt,
    path: '/',
  });
  
  return token;
}

/**
 * Get the current user from the session token
 */
export async function getUserFromSession(): Promise<{ 
  id: string; 
  email: string; 
  role: string; 
  name: string | null;
  createdAt?: Date;
} | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get('session_token')?.value;
  
  if (!token) return null;

  const session = await prisma.session.findUnique({
    where: { token },
    include: { user: true },
  });
  
  if (!session || session.expiresAt < new Date()) return null;

  return {
    id: session.user.id,
    email: session.user.email,
    role: session.user.role,
    name: session.user.name,
    createdAt: session.user.createdAt,
  };
}

/**
 * Logout the current user
 */
export async function logout(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get('session_token')?.value;
  
  if (token) {
    await prisma.session.deleteMany({ 
      where: { token } 
    });
  }
  
  cookieStore.delete('session_token');
}

/**
 * Get session from token (for server-side validation)
 */
export async function getSessionFromToken(token: string) {
  const session = await prisma.session.findUnique({
    where: { token },
    include: { user: true },
  });
  
  if (!session || session.expiresAt < new Date()) {
    return null;
  }
  
  return session;
}

/**
 * Extend session expiration
 */
export async function extendSession(token: string): Promise<void> {
  const expiresAt = new Date(Date.now() + SESSION_DURATION);
  await prisma.session.update({
    where: { token },
    data: { expiresAt },
  });
  
  const cookieStore = await cookies();
  cookieStore.set('session_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    expires: expiresAt,
    path: '/',
  });
}

/**
 * Check if a user has admin role
 */
export function isAdmin(user: { role: string } | null): boolean {
  return user?.role === 'ADMIN';
}

/**
 * Check if a user is authenticated
 */
export function isAuthenticated(user: { id: string } | null): boolean {
  return user !== null;
}

/**
 * Get all active sessions for a user (for security)
 */
export async function getUserSessions(userId: string) {
  return prisma.session.findMany({
    where: {
      userId,
      expiresAt: { gt: new Date() },
    },
    orderBy: { createdAt: 'desc' },
  });
}

/**
 * Revoke all sessions for a user (logout from all devices)
 */
export async function revokeAllUserSessions(userId: string): Promise<void> {
  await prisma.session.deleteMany({
    where: { userId },
  });
}

/**
 * Revoke a specific session
 */
export async function revokeSession(token: string): Promise<void> {
  await prisma.session.deleteMany({
    where: { token },
  });
}

/**
 * Get session expiry time
 */
export function getSessionExpiry(): Date {
  return new Date(Date.now() + SESSION_DURATION);
}

/**
 * Generate a CSRF token (for additional security)
 */
export function generateCSRFToken(): string {
  return randomBytes(32).toString('hex');
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate password strength
 */
export function isStrongPassword(password: string): boolean {
  // At least 6 characters
  if (password.length < 6) return false;
  // Contains at least one number (optional)
  // Contains at least one letter (optional)
  return true;
}