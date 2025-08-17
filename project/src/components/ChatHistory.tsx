import React from 'react';
import { ChatMessage } from '../utils/chatbot';
import ProductCard from './ProductCard';

interface ChatHistoryProps {
  messages: ChatMessage[];
}

const ChatHistory: React.FC<ChatHistoryProps> = ({ messages }) => {
  const assistantMessages = messages.filter(m => !m.isUser);

  if (assistantMessages.length === 0) {
    return (
      <div className="bg-black/20 backdrop-blur-sm rounded-lg p-6 border border-white/20">
        <div className="bg-white/90 rounded-lg p-4 text-gray-800">
          <p>Hello, my name is Lisa. How can I help you today?</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black/20 backdrop-blur-sm rounded-lg p-6 border border-white/20">
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {assistantMessages.map((message) => (
          <div key={message.id} className="space-y-3">
            {/* Text Response */}
            <div className="bg-white/90 rounded-lg p-4 shadow-md">
              <p className="text-gray-800 leading-relaxed">{message.text}</p>
            </div>
            
            {/* Product Cards */}
            {message.products && message.products.length > 0 && (
              <div className="space-y-3">
                {message.products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChatHistory;