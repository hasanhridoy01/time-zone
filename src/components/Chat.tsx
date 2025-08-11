import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, Bot, User } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const ChatApp: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your AI assistant. I can help you with information about the Clock, Alarm, Calculator features, or just have a friendly chat. How can I help you today?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    // Time-related responses
    if (lowerMessage.includes('time')) {
      const bangladeshTime = new Date(new Date().getTime() + new Date().getTimezoneOffset() * 60000 + 6 * 3600000);
      return `The current time in Bangladesh is ${bangladeshTime.toLocaleTimeString()}`;
    }
    
    // Weather responses
    if (lowerMessage.includes('weather')) {
      return 'I don\'t have access to real weather data, but I hope it\'s nice where you are!';
    }

    // Greeting responses
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return 'Hello there! Nice to meet you!';
    }

    // Bangladesh-related responses
    if (lowerMessage.includes('bangladesh') || lowerMessage.includes('dhaka')) {
      return 'Bangladesh is a beautiful country! Dhaka is set as the default timezone in this app.';
    }

    // Calculator-related responses
    if (lowerMessage.includes('calculator') || lowerMessage.includes('calculate') || lowerMessage.includes('math')) {
      return 'You can use the calculator tab to perform mathematical operations! It supports basic and scientific functions.';
    }

    // Alarm-related responses
    if (lowerMessage.includes('alarm') || lowerMessage.includes('wake up') || lowerMessage.includes('reminder')) {
      return 'You can set alarms in the Alarm tab! You can customize the time, days, and labels for your alarms.';
    }

    // Clock-related responses
    if (lowerMessage.includes('clock') || lowerMessage.includes('watch')) {
      return 'The Clock tab shows both digital and analog clocks with multiple timezone support!';
    }

    // Help responses
    if (lowerMessage.includes('help') || lowerMessage.includes('what can you do')) {
      return 'I can help you with information about the app features: Clock, Alarm, Calculator, and Chat. Just ask me about any of these!';
    }

    // Default responses
    const responses = [
      'That\'s an interesting point! Can you tell me more?',
      'I understand. Let me think about that for a moment.',
      'Thanks for sharing that with me!',
      'That sounds great! What would you like to know?',
      'I see what you mean. Here\'s what I think...',
      'That\'s a good question! Let me help you with that.',
      'Interesting! I\'d love to hear more about your thoughts.',
      'I appreciate you asking! Here\'s my perspective...',
      'Feel free to ask me about the app features or anything else!',
      'I\'m here to help! What would you like to know?',
    ];

    return responses[Math.floor(Math.random() * responses.length)];
  };

  const sendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');

    // Simulate bot response after a delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateBotResponse(inputMessage),
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="backdrop-blur-md bg-white/10 rounded-2xl border border-white/20 shadow-2xl max-w-4xl mx-auto h-[600px] flex flex-col">
      <div className="flex items-center justify-center p-6 border-b border-white/20">
        <h2 className="flex items-center gap-2 text-base font-bold text-white md:text-2xl">
          <MessageCircle size={24} />
          Chat Assistant
        </h2>
      </div>

      {/* Messages */}
      <div className="flex-1 p-6 space-y-4 overflow-y-auto">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex items-start gap-3 ${
              message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center ${
                message.sender === 'user'
                  ? 'bg-blue-500'
                  : 'bg-purple-500'
              }`}
            >
              {message.sender === 'user' ? (
                <User size={16} className="text-white" />
              ) : (
                <Bot size={16} className="text-white" />
              )}
            </div>
            <div
              className={`max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-xl ${
                message.sender === 'user'
                  ? 'bg-blue-500 text-white'
                  : 'bg-white/20 text-white'
              }`}
            >
              <p className="text-sm">{message.text}</p>
              <p
                className={`text-xs mt-1 ${
                  message.sender === 'user' ? 'text-blue-100' : 'text-white/60'
                }`}
              >
                {message.timestamp.toLocaleTimeString()}
              </p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-6 border-t border-white/20">
        <div className="flex gap-3">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="flex-1 px-4 py-3 text-white border bg-white/20 rounded-xl border-white/30 focus:border-white/50 focus:outline-none placeholder-white/50"
          />
          <button
            onClick={sendMessage}
            disabled={!inputMessage.trim()}
            className="flex items-center gap-2 px-6 py-3 text-white transition-colors duration-200 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-500/50 rounded-xl"
          >
            <Send size={18} />
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatApp;