/* eslint-disable react-hooks/immutability */
'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

interface RealtimeEvent {
  type: string;
  data: unknown;
  timestamp: Date;
}

interface UseRealtimeOptions {
  url?: string;
  autoConnect?: boolean;
  reconnectInterval?: number;
  maxReconnectAttempts?: number;
}

interface UseRealtimeReturn {
  isConnected: boolean;
  isConnecting: boolean;
  error: string | null;
  events: RealtimeEvent[];
  send: (type: string, data: unknown) => void;
  subscribe: (eventType: string, callback: (data: unknown) => void) => () => void;
  connect: () => void;
  disconnect: () => void;
  clearEvents: () => void;
  lastEvent: RealtimeEvent | null;
}

// Simple event emitter for subscription management
class EventEmitter {
  private listeners: Map<string, Set<(data: unknown) => void>> = new Map();

  on(event: string, callback: (data: unknown) => void): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);
    
    return () => {
      this.listeners.get(event)?.delete(callback);
    };
  }

  emit(event: string, data: unknown): void {
    this.listeners.get(event)?.forEach(callback => callback(data));
  }

  clear(): void {
    this.listeners.clear();
  }
}

export function useRealtime(options: UseRealtimeOptions = {}): UseRealtimeReturn {
  const {
    url = '/api/realtime',
    autoConnect = false,
    reconnectInterval = 5000,
    maxReconnectAttempts = 5,
  } = options;

  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [events, setEvents] = useState<RealtimeEvent[]>([]);
  
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectAttemptsRef = useRef(0);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const emitterRef = useRef<EventEmitter>(new EventEmitter());

  // Add event to history
  const addEvent = useCallback((type: string, data: unknown) => {
    const newEvent: RealtimeEvent = {
      type,
      data,
      timestamp: new Date(),
    };
    setEvents(prev => [...prev.slice(-99), newEvent]); // Keep last 100 events
    emitterRef.current.emit(type, data);
    emitterRef.current.emit('*', newEvent);
  }, []);

  // Send message
  const send = useCallback((type: string, data: unknown) => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type, data }));
    } else {
      console.warn('WebSocket is not connected');
    }
  }, []);

  // Define connect function with useCallback, but handle reconnection separately
  const connect = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      return;
    }

    setIsConnecting(true);
    setError(null);

    try {
      const ws = new WebSocket(url);
      wsRef.current = ws;

      ws.onopen = () => {
        console.log('WebSocket connected');
        setIsConnected(true);
        setIsConnecting(false);
        setError(null);
        reconnectAttemptsRef.current = 0;
        addEvent('connection', { status: 'connected' });
      };

      ws.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data) as { type?: string; data?: unknown };
          addEvent(message.type || 'message', message.data || message);
        } catch (err) {
          console.error('Failed to parse WebSocket message:', err);
          addEvent('error', { error: 'Invalid message format' });
        }
      };

      ws.onerror = () => {
        console.error('WebSocket error');
        setError('WebSocket connection error');
        addEvent('error', { error: 'Connection error' });
      };

      ws.onclose = (event) => {
        console.log('WebSocket closed:', event.code, event.reason);
        setIsConnected(false);
        setIsConnecting(false);
        addEvent('disconnection', { code: event.code, reason: event.reason });

        // Attempt to reconnect using a separate function to avoid circular dependency
        if (reconnectAttemptsRef.current < maxReconnectAttempts) {
          reconnectAttemptsRef.current++;
          reconnectTimeoutRef.current = setTimeout(() => {
            console.log(`Reconnecting... Attempt ${reconnectAttemptsRef.current}`);
            // Use a fresh connection attempt
            const attemptReconnect = () => {
              if (wsRef.current?.readyState !== WebSocket.OPEN) {
                connect();
              }
            };
            attemptReconnect();
          }, reconnectInterval);
        } else {
          setError('Max reconnection attempts reached');
        }
      };
    } catch (err) {
      console.error('Failed to create WebSocket:', err);
      setError('Failed to create WebSocket connection');
      setIsConnecting(false);
    }
  }, [url, reconnectInterval, maxReconnectAttempts, addEvent]);

  // Disconnect WebSocket
  const disconnect = useCallback(() => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }
    
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    
    setIsConnected(false);
    setIsConnecting(false);
    reconnectAttemptsRef.current = 0;
    addEvent('disconnection', { manual: true });
  }, [addEvent]);

  // Subscribe to events
  const subscribe = useCallback((eventType: string, callback: (data: unknown) => void) => {
    return emitterRef.current.on(eventType, callback);
  }, []);

  // Clear event history
  const clearEvents = useCallback(() => {
    setEvents([]);
  }, []);

  // Auto-connect on mount
  useEffect(() => {
    if (autoConnect) {
      connect();
    }
    
    const currentEmitter = emitterRef.current;
    return () => {
      disconnect();
      currentEmitter.clear();
    };
  }, [autoConnect, connect, disconnect]);

  return {
    isConnected,
    isConnecting,
    error,
    events,
    send,
    subscribe,
    connect,
    disconnect,
    clearEvents,
    lastEvent: events[events.length - 1] || null,
  };
}