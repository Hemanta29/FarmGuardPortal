import { useState, useEffect, useCallback } from 'react';

interface VoiceRecognitionHook {
  isListening: boolean;
  transcript: string;
  isSupported: boolean;
  startListening: () => void;
  stopListening: () => void;
  resetTranscript: () => void;
}

declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}

export function useVoiceRecognition(): VoiceRecognitionHook {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [recognition, setRecognition] = useState<any>(null);
  
  const isSupported = 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;

  useEffect(() => {
    if (!isSupported) return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognitionInstance = new SpeechRecognition();
    
    recognitionInstance.continuous = false;
    recognitionInstance.interimResults = false;
    recognitionInstance.lang = 'en-US';

    recognitionInstance.onstart = () => {
      setIsListening(true);
    };

    recognitionInstance.onresult = (event: any) => {
      const result = event.results[0][0].transcript;
      setTranscript(result);
      processVoiceCommand(result);
    };

    recognitionInstance.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
    };

    recognitionInstance.onend = () => {
      setIsListening(false);
    };

    setRecognition(recognitionInstance);

    return () => {
      if (recognitionInstance) {
        recognitionInstance.stop();
      }
    };
  }, [isSupported]);

  const startListening = useCallback(() => {
    if (recognition && !isListening) {
      setTranscript('');
      recognition.start();
    }
  }, [recognition, isListening]);

  const stopListening = useCallback(() => {
    if (recognition && isListening) {
      recognition.stop();
    }
  }, [recognition, isListening]);

  const resetTranscript = useCallback(() => {
    setTranscript('');
  }, []);

  const processVoiceCommand = (command: string) => {
    const lowerCommand = command.toLowerCase();
    
    // Voice command routing
    if (lowerCommand.includes('dashboard') || lowerCommand.includes('home')) {
      window.location.hash = '#/dashboard';
      speak('Opening dashboard');
    } else if (lowerCommand.includes('animal') || lowerCommand.includes('livestock')) {
      window.location.hash = '#/animals';
      speak('Opening animal management');
    } else if (lowerCommand.includes('treatment') || lowerCommand.includes('medicine')) {
      window.location.hash = '#/treatments';
      speak('Opening treatment records');
    } else if (lowerCommand.includes('compliance') || lowerCommand.includes('safety')) {
      window.location.hash = '#/compliance';
      speak('Opening compliance dashboard');
    } else if (lowerCommand.includes('analytics') || lowerCommand.includes('report')) {
      window.location.hash = '#/analytics';
      speak('Opening analytics');
    } else if (lowerCommand.includes('farm') || lowerCommand.includes('property')) {
      window.location.hash = '#/farms';
      speak('Opening farm management');
    } else if (lowerCommand.includes('scan') || lowerCommand.includes('qr code')) {
      window.location.hash = '#/qr-scanner';
      speak('Opening QR scanner');
    } else if (lowerCommand.includes('add treatment')) {
      window.location.hash = '#/add-treatment';
      speak('Opening treatment form');
    } else {
      speak('Command not recognized. Please try again.');
    }
  };

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.pitch = 1;
      utterance.volume = 0.8;
      speechSynthesis.speak(utterance);
    }
  };

  return {
    isListening,
    transcript,
    isSupported,
    startListening,
    stopListening,
    resetTranscript
  };
}
