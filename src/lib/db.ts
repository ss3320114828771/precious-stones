import { PrismaClient, Prisma } from '@prisma/client';

// Global variable for Prisma client
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Create Prisma client with logging options
export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: process.env.NODE_ENV === 'development' 
    ? ['query', 'error', 'warn'] 
    : ['error'],
  errorFormat: 'pretty',
});

// In development, save to global to prevent multiple instances
if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

// Type for Prisma transaction
export type PrismaTransaction = Prisma.TransactionClient;

// Helper function to handle database errors
export function handleDatabaseError(error: unknown): string {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    // Handle known Prisma errors
    switch (error.code) {
      case 'P2002':
        return 'A unique constraint would be violated on the database.';
      case 'P2003':
        return 'Foreign key constraint failed.';
      case 'P2025':
        return 'Record not found.';
      default:
        return `Database error: ${error.message}`;
    }
  }
  
  if (error instanceof Prisma.PrismaClientValidationError) {
    return 'Invalid data provided to database.';
  }
  
  if (error instanceof Error) {
    return error.message;
  }
  
  return 'An unknown database error occurred.';
}

// Check database connection
export async function checkDatabaseConnection(): Promise<{
  connected: boolean;
  error?: string;
}> {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return { connected: true };
  } catch (error) {
    return { 
      connected: false, 
      error: handleDatabaseError(error) 
    };
  }
}

// Get database connection status
export async function getDatabaseStatus(): Promise<{
  status: 'connected' | 'disconnected' | 'error';
  message?: string;
}> {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return { status: 'connected' };
  } catch (error) {
    return { 
      status: 'error', 
      message: handleDatabaseError(error) 
    };
  }
}

// Graceful shutdown function
export async function disconnectDatabase(): Promise<void> {
  try {
    await prisma.$disconnect();
    console.log('🔌 Database disconnected');
  } catch (error) {
    console.error('Error disconnecting database:', error);
  }
}

// Optional: Health check endpoint helper
export async function healthCheck(): Promise<{
  database: {
    status: 'up' | 'down';
    latency?: number;
    error?: string;
  };
}> {
  const start = Date.now();
  
  try {
    await prisma.$queryRaw`SELECT 1`;
    const latency = Date.now() - start;
    
    return {
      database: {
        status: 'up',
        latency,
      },
    };
  } catch (error) {
    return {
      database: {
        status: 'down',
        error: handleDatabaseError(error),
      },
    };
  }
}

// Export Prisma types for convenience
export type { Prisma };