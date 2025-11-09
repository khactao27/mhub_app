'use client'
import { useState, useEffect } from 'react';

export default function Dashboard() {

    const [messages, setMessages] = useState('');

    useEffect(() => {
        // Create an EventSource to listen to SSE events
        const eventSource = new EventSource('http://localhost:8082/sse/connect/taodk');
        // Handle incoming messages
        eventSource.onmessage = (event) => {
            console.log('Data received: ', event.data)
          setMessages((): string => event.data);
        };
        // Handle errors
        eventSource.onerror = () => {
          console.error('Error connecting to SSE server.');
          eventSource.close();
        };
        // Cleanup on unmount
        return () => {
          eventSource.close();
        };
      }, []);
      return (
        <div style={{ padding: '20px' }}>
          <h1>Server-Sent Events (SSE) with Next.js</h1>
          <div>
              <p>Message received: {messages}</p>
          </div>
        </div>
      );
}