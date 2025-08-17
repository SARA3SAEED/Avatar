import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import LoginOverlay from './components/LoginOverlay';
import SuggestedQuestions from './components/SuggestedQuestions';
import AvatarSection from './components/AvatarSection';
import ChatHistory from './components/ChatHistory';
import { SpeechManager } from './utils/speechUtils';
import { ChatBot, ChatMessage } from './utils/chatbot';

const App: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [spokenText, setSpokenText] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('Lisa');
  const [selectedVoice, setSelectedVoice] = useState('en-US-AvaMultilingualNeural');
  const [speechManager] = useState(() => new SpeechManager());
  const [chatBot] = useState(() => new ChatBot());
  const [cartCount] = useState(0);

  const suggestedQuestions = [
    "What is the warranty for women's hiking boots?",
    "Do you have a tent for two people?",
    "How many bonus points do I have?",
    "When will my order arrive?"
  ];

  const handleLogin = (avatar: string, voice: string) => {
    setSelectedAvatar(avatar);
    setSelectedVoice(voice);
    setIsLoggedIn(true);
  };

  const handleUserInput = useCallback(async (userText: string) => {
    setSpokenText(userText);
    
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      text: userText,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    // Generate bot response
    const botResponse = chatBot.generateResponse(userText);
    setMessages(prev => [...prev, botResponse]);

    // Speak the response
    setIsSpeaking(true);
    try {
      await speechManager.speak(botResponse.text);
    } catch (error) {
      console.error('Speech synthesis error:', error);
    } finally {
      setIsSpeaking(false);
      setSpokenText('');
    }
  }, [chatBot, speechManager]);

  const startListening = useCallback(async () => {
    if (isListening) return;

    setSpokenText('Listening...');
    setIsListening(true);
    try {
      await speechManager.startListening(
        (text) => {
          console.log('Speech recognized:', text);
          handleUserInput(text);
        },
        (error) => {
          console.error('Speech recognition error:', error);
          if (error === 'not-allowed') {
            setSpokenText('Microphone access denied. Please enable it in your browser settings.');
          } else {
            setSpokenText('Speech recognition error occurred');
          }
          setIsListening(false);
        }
      );
    } catch (error) {
      console.error('Failed to start listening:', error);
      if (error instanceof Error && error.message === 'not-allowed') {
        setSpokenText('Microphone access denied. Please enable it in your browser settings.');
      } else {
        setSpokenText('Failed to start speech recognition');
      }
      setIsListening(false);
    }
  }, [isListening, speechManager, handleUserInput]);

  const stopListening = useCallback(() => {
    speechManager.stopListening();
    setIsListening(false);
    setSpokenText('');
  }, [speechManager]);

  const handleQuestionClick = useCallback((question: string) => {
    handleUserInput(question);
  }, [handleUserInput]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      speechManager.stopListening();
      speechManager.stopSpeaking();
    };
  }, [speechManager]);

  if (!isLoggedIn) {
    return <LoginOverlay onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1920')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />
      
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10">
        <Header cartCount={cartCount} />
        
        <main className="container mx-auto px-4 py-8">
          {/* Hero Title */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Shop Easily With Talking Avatar
            </h1>
          </div>

          {/* Main Content - Three Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Left: Suggested Questions */}
            <div className="order-2 lg:order-1">
              <SuggestedQuestions
                questions={suggestedQuestions}
                onQuestionClick={handleQuestionClick}
              />
            </div>

            {/* Center: Avatar */}
            <div className="order-1 lg:order-2">
              <AvatarSection
                isListening={isListening}
                isSpeaking={isSpeaking}
                isSupported={speechManager.isSpeechSupported()}
                onStartListening={startListening}
                onStopListening={stopListening}
                spokenText={spokenText}
              />
            </div>

            {/* Right: Chat History */}
            <div className="order-3 lg:order-3">
              <ChatHistory messages={messages} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;