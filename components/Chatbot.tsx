
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenAI, Chat } from '@google/genai';
import { ChatMessage, MessageAuthor } from '../types';

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chat, setChat] = useState<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const initializeChat = useCallback(() => {
    if (!process.env.API_KEY) {
        console.error("API_KEY environment variable not set.");
        setMessages(prev => [...prev, { author: MessageAuthor.BOT, text: "I'm sorry, my connection is not configured correctly. Please contact support." }]);
        return;
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const newChat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `You are a friendly and helpful AI assistant for the Aryan Institute of Engineering.
        Your goal is to answer questions from prospective students, current students, and parents.
        Provide information about departments (Computer Science, Mechanical, Civil, Electrical), admissions, campus life (library, sports, hostels), and contact details.
        Keep your answers concise, accurate, and professional.
        If you don't know the answer, politely say that you don't have that information.`,
      },
    });
    setChat(newChat);
    setMessages([
        { author: MessageAuthor.BOT, text: "Hello! How can I help you with information about the Aryan Institute of Engineering today?" }
    ]);
  }, []);

  useEffect(() => {
    if (isOpen && !chat) {
      initializeChat();
    }
  }, [isOpen, chat, initializeChat]);


  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || isLoading || !chat) return;

    const userMessage: ChatMessage = { author: MessageAuthor.USER, text: userInput };
    setMessages(prev => [...prev, userMessage]);
    setUserInput('');
    setIsLoading(true);

    try {
      const responseStream = await chat.sendMessageStream({ message: userInput });
      
      let botResponse = '';
      setMessages(prev => [...prev, { author: MessageAuthor.BOT, text: '...' }]);

      for await (const chunk of responseStream) {
        botResponse += chunk.text;
        setMessages(prev => {
            const newMessages = [...prev];
            newMessages[newMessages.length - 1] = { author: MessageAuthor.BOT, text: botResponse };
            return newMessages;
        });
      }
    } catch (error) {
      console.error('Error sending message to Gemini:', error);
      setMessages(prev => [...prev, { author: MessageAuthor.BOT, text: "Sorry, I'm having trouble connecting right now. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <>
      <div className={`fixed bottom-0 right-0 m-4 sm:m-8 transition-transform duration-300 ${isOpen ? 'translate-x-full' : 'translate-x-0'}`}>
        <button
          onClick={() => setIsOpen(true)}
          className="bg-brand-blue text-white rounded-full p-4 shadow-lg hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:ring-offset-2"
          aria-label="Open Chat"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
      </div>

      <div className={`fixed bottom-0 right-0 sm:m-8 bg-white rounded-t-lg sm:rounded-lg shadow-2xl w-full sm:w-96 h-[70vh] sm:h-auto sm:max-h-[80vh] flex flex-col transition-transform duration-500 ease-in-out transform ${isOpen ? 'translate-x-0' : 'translate-x-[calc(100%+2rem)]'}`}>
        <header className="bg-brand-blue text-white p-4 flex justify-between items-center rounded-t-lg sm:rounded-t-lg">
          <h3 className="font-bold text-lg">Campus Assistant</h3>
          <button onClick={() => setIsOpen(false)} className="hover:text-brand-gold" aria-label="Close Chat">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>

        <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
          {messages.map((msg, index) => (
            <div key={index} className={`flex my-2 ${msg.author === MessageAuthor.USER ? 'justify-end' : 'justify-start'}`}>
              <div className={`rounded-lg px-4 py-2 max-w-[80%] whitespace-pre-wrap ${msg.author === MessageAuthor.USER ? 'bg-brand-gold text-brand-blue' : 'bg-gray-200 text-brand-dark'}`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start my-2">
                <div className="rounded-lg px-4 py-2 bg-gray-200 text-brand-dark">
                    <span className="animate-pulse">...</span>
                </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        <form onSubmit={handleSendMessage} className="p-4 border-t">
          <div className="flex items-center bg-gray-100 rounded-full">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Ask a question..."
              className="w-full bg-transparent px-4 py-2 focus:outline-none"
              disabled={isLoading}
            />
            <button type="submit" disabled={isLoading || !userInput.trim()} className="bg-brand-blue text-white rounded-full p-2 m-1 disabled:bg-gray-400 hover:bg-blue-900 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Chatbot;

