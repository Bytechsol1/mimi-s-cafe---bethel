import React, { useState } from 'react';
import { Sparkles, Send, ChefHat } from 'lucide-react';
import { askChefMimi } from '../services/geminiService';

const AIChef: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    const answer = await askChefMimi(question);
    setResponse(answer);
    setLoading(false);
    setQuestion('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      
      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white rounded-2xl shadow-2xl border border-stone-200 w-80 mb-4 overflow-hidden transition-all duration-300 animate-in slide-in-from-bottom-5">
          <div className="bg-stone-900 p-4 flex items-center justify-between">
            <div className="flex items-center space-x-2 text-white">
              <ChefHat className="w-5 h-5 text-amber-500" />
              <span className="font-bold">Ask Chef Mimi</span>
            </div>
            <button 
              onClick={() => {
                  setIsOpen(false);
                  setResponse('');
              }} 
              className="text-stone-400 hover:text-white"
            >
              &times;
            </button>
          </div>
          
          <div className="p-4 h-64 overflow-y-auto bg-stone-50 flex flex-col space-y-4">
            {!response && !loading && (
              <p className="text-stone-500 text-sm text-center mt-8">
                Bonjour! I am Chef Mimi. Ask me for recommendations or about ingredients!
              </p>
            )}
            
            {response && (
              <div className="bg-white border border-stone-100 p-3 rounded-lg rounded-tl-none shadow-sm text-sm text-stone-700">
                <span className="font-bold text-amber-600 block mb-1">Mimi:</span>
                {response}
              </div>
            )}
            
            {loading && (
              <div className="flex justify-center py-4">
                 <div className="animate-pulse flex space-x-2">
                    <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                    <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                    <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                 </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="p-2 border-t border-stone-200 bg-white">
            <div className="flex items-center bg-stone-100 rounded-full px-4 py-2">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask for a suggestion..."
                className="bg-transparent border-none focus:ring-0 text-sm w-full text-stone-800 placeholder-stone-400 outline-none"
              />
              <button 
                type="submit" 
                disabled={loading || !question.trim()}
                className="text-amber-600 hover:text-amber-700 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-amber-600 hover:bg-amber-700 text-white p-4 rounded-full shadow-lg transition-transform hover:scale-105 flex items-center justify-center"
      >
        {isOpen ? <span className="font-bold text-xl">X</span> : <Sparkles className="w-6 h-6" />}
      </button>
    </div>
  );
};

export default AIChef;