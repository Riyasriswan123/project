import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Volume2 } from 'lucide-react';
import type { GroceryItem } from '../types';

interface VoiceAssistantProps {
  groceryItems: GroceryItem[];
  onReorderItem: (itemId: string) => void;
}

const VoiceAssistant: React.FC<VoiceAssistantProps> = ({ 
  groceryItems, 
  onReorderItem 
}) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    setIsSupported('webkitSpeechRecognition' in window || 'SpeechRecognition' in window);
  }, []);

  const startListening = () => {
    if (!isSupported) return;

    const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      setTranscript('');
      setResponse('');
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript.toLowerCase();
      setTranscript(transcript);
      processVoiceCommand(transcript);
    };

    recognition.onerror = () => {
      setIsListening(false);
      setResponse('Sorry, I didn\'t catch that. Please try again.');
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const processVoiceCommand = (command: string) => {
    if (command.includes('what should i reorder') || command.includes('what do i need')) {
      const urgentItems = groceryItems.filter(item => item.urgency === 'urgent');
      if (urgentItems.length > 0) {
        const itemNames = urgentItems.map(item => item.name).join(', ');
        setResponse(`You should reorder: ${itemNames}`);
        speak(`You should reorder: ${itemNames}`);
      } else {
        setResponse('You\'re all stocked up! No urgent items need reordering.');
        speak('You\'re all stocked up! No urgent items need reordering.');
      }
    } else if (command.includes('add') && command.includes('milk')) {
      const milkItem = groceryItems.find(item => item.name.toLowerCase().includes('milk'));
      if (milkItem) {
        onReorderItem(milkItem.id);
        setResponse('Added milk to your reorder list!');
        speak('Added milk to your reorder list!');
      }
    } else if (command.includes('add') && command.includes('bread')) {
      const breadItem = groceryItems.find(item => item.name.toLowerCase().includes('bread'));
      if (breadItem) {
        onReorderItem(breadItem.id);
        setResponse('Added bread to your reorder list!');
        speak('Added bread to your reorder list!');
      }
    } else {
      setResponse('I can help you check what to reorder or add specific items to your list. Try saying "What should I reorder?" or "Add milk to reorder list"');
      speak('I can help you check what to reorder or add specific items to your list.');
    }
  };

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      speechSynthesis.speak(utterance);
    }
  };

  if (!isSupported) {
    return (
      <div className="card">
        <div className="text-center py-8">
          <MicOff className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">Voice features not supported in this browser</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center space-x-2 mb-6">
        <Volume2 className="w-5 h-5 text-primary-600" />
        <h2 className="text-xl font-bold text-gray-900">Voice Assistant</h2>
      </div>
      
      <div className="text-center space-y-4">
        <button
          onClick={startListening}
          disabled={isListening}
          className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-200 ${
            isListening 
              ? 'bg-error-500 hover:bg-error-600 animate-pulse' 
              : 'bg-primary-600 hover:bg-primary-700'
          } text-white shadow-lg hover:shadow-xl`}
        >
          {isListening ? (
            <MicOff className="w-8 h-8" />
          ) : (
            <Mic className="w-8 h-8" />
          )}
        </button>
        
        <div>
          <p className="text-sm text-gray-600 mb-2">
            {isListening ? 'Listening...' : 'Tap to speak'}
          </p>
          
          {transcript && (
            <div className="bg-gray-50 rounded-lg p-3 mb-3">
              <p className="text-sm text-gray-700">
                <strong>You said:</strong> "{transcript}"
              </p>
            </div>
          )}
          
          {response && (
            <div className="bg-primary-50 rounded-lg p-3">
              <p className="text-sm text-primary-900">
                <strong>ReorderIQ:</strong> {response}
              </p>
            </div>
          )}
        </div>
        
        <div className="text-xs text-gray-500 space-y-1">
          <p><strong>Try saying:</strong></p>
          <p>"What should I reorder?"</p>
          <p>"Add milk to reorder list"</p>
        </div>
      </div>
    </div>
  );
};

export default VoiceAssistant;