import { useState, useEffect } from 'react';
import io from 'socket.io-client';

const useWebSocket = (url) => {
  const [data, setData] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    console.log('Connecting to socket at:', url);
    
    // Connect to Socket.IO server
    const socket = io(url, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000
    });

    socket.on('connect', () => {
      console.log('✅ Socket.IO connected');
      setIsConnected(true);
    });

    socket.on('training_update', (updateData) => {
      console.log('📊 Received training update:', updateData);
      setData(updateData);
    });

    socket.on('disconnect', () => {
      console.log('❌ Socket.IO disconnected');
      setIsConnected(false);
    });

    socket.on('connect_error', (error) => {
      console.error('Connection error:', error);
      setIsConnected(false);
    });

    // Cleanup on unmount
    return () => {
      console.log('Disconnecting socket...');
      socket.disconnect();
    };
  }, [url]);

  return { data, isConnected };
};

export default useWebSocket;