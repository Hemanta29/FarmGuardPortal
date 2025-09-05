import { useState, useEffect } from 'react';
import { useVoiceRecognition } from '@/hooks/useVoiceRecognition';

export default function VoiceAssistant() {
  const { isListening, transcript, isSupported, startListening, stopListening, resetTranscript } = useVoiceRecognition();
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (transcript) {
      setCommandHistory(prev => [transcript, ...prev.slice(0, 4)]);
      setIsProcessing(true);
      
      // Simulate processing delay
      setTimeout(() => {
        setIsProcessing(false);
      }, 1000);
    }
  }, [transcript]);

  const handleToggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      resetTranscript();
      startListening();
    }
  };

  const suggestedCommands = [
    "Add treatment for cow 001",
    "Show me compliance report", 
    "Check withdrawal dates",
    "Record vaccination for all cattle",
    "Open animal management",
    "Generate analytics report",
    "Scan QR code",
    "Show farm dashboard"
  ];

  if (!isSupported) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4 font-display">Voice Assistant</h2>
          <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-8">
            <svg className="w-16 h-16 text-destructive mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.268 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <h3 className="text-lg font-semibold text-destructive mb-2">Voice Recognition Not Supported</h3>
            <p className="text-muted-foreground">Your browser doesn't support voice recognition. Please use a modern browser like Chrome, Edge, or Safari.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-4 font-display">Voice Assistant</h2>
        <p className="text-muted-foreground">Speak naturally to record treatments and access information</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Voice Interface */}
        <div className="lg:col-span-2">
          <div className="bg-card rounded-xl p-8 border border-border hover-lift mb-6">
            <div className="text-center">
              {/* Voice Indicator */}
              <div className="relative mb-8">
                <div className={`w-32 h-32 mx-auto rounded-full flex items-center justify-center transition-all duration-300 ${
                  isListening 
                    ? 'bg-gradient-to-r from-primary to-chart-1 animate-pulse shadow-lg' 
                    : 'bg-primary/20'
                }`}>
                  <svg className={`w-12 h-12 transition-colors ${
                    isListening ? 'text-white' : 'text-primary'
                  }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                </div>
                
                {/* Listening Animation */}
                {isListening && (
                  <>
                    <div className="absolute inset-0 rounded-full border-4 border-primary animate-ping"></div>
                    <div className="absolute inset-4 rounded-full border-2 border-primary/50 animate-ping" style={{ animationDelay: '0.5s' }}></div>
                  </>
                )}
              </div>
              
              {/* Status Text */}
              <div className="mb-6">
                {isListening ? (
                  <div className="space-y-2">
                    <p className="text-lg font-medium text-primary" data-testid="text-listening-status">
                      🎤 Listening...
                    </p>
                    <p className="text-sm text-muted-foreground">Speak your command clearly</p>
                  </div>
                ) : isProcessing ? (
                  <div className="space-y-2">
                    <p className="text-lg font-medium text-chart-2" data-testid="text-processing-status">
                      ⚡ Processing...
                    </p>
                    <p className="text-sm text-muted-foreground">Understanding your command</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-lg font-medium text-foreground" data-testid="text-ready-status">
                      🎯 Ready to listen
                    </p>
                    <p className="text-sm text-muted-foreground">Click the button to start</p>
                  </div>
                )}
              </div>
              
              {/* Transcript Display */}
              {transcript && (
                <div className="mb-6 p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">You said:</p>
                  <p className="font-medium text-foreground" data-testid="text-transcript">
                    "{transcript}"
                  </p>
                </div>
              )}
              
              {/* Control Button */}
              <button
                onClick={handleToggleListening}
                className={`px-8 py-3 rounded-lg font-medium transition-all ${
                  isListening
                    ? 'bg-destructive text-destructive-foreground hover:bg-destructive/90'
                    : 'bg-primary text-primary-foreground hover:bg-primary/90'
                }`}
                data-testid="button-toggle-voice"
              >
                {isListening ? (
                  <>
                    <svg className="w-5 h-5 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
                    </svg>
                    Stop Listening
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                    </svg>
                    Start Listening
                  </>
                )}
              </button>
            </div>
          </div>
          
          {/* Command History */}
          <div className="bg-card rounded-xl p-6 border border-border hover-lift">
            <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Recent Commands</h3>
            <div className="space-y-3">
              {commandHistory.length > 0 ? (
                commandHistory.map((command, index) => (
                  <div key={index} className="p-3 bg-muted/50 rounded-lg" data-testid={`command-history-${index}`}>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-foreground">"{command}"</p>
                      <span className="text-xs text-muted-foreground">
                        {index === 0 ? 'Just now' : `${index + 1} command${index > 0 ? 's' : ''} ago`}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <svg className="w-12 h-12 text-muted-foreground mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                  <p className="text-muted-foreground">No voice commands yet</p>
                  <p className="text-sm text-muted-foreground mt-1">Start speaking to see your command history</p>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          {/* Suggested Commands */}
          <div className="bg-card rounded-xl p-6 border border-border hover-lift">
            <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Try Saying:</h3>
            <div className="space-y-2">
              {suggestedCommands.map((command, index) => (
                <button
                  key={index}
                  onClick={() => {
                    // Simulate voice command
                    setCommandHistory(prev => [command, ...prev.slice(0, 4)]);
                  }}
                  className="w-full text-left p-3 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors"
                  data-testid={`button-suggested-command-${index}`}
                >
                  "{command}"
                </button>
              ))}
            </div>
          </div>
          
          {/* Voice Recognition Status */}
          <div className="bg-card rounded-xl p-6 border border-border hover-lift">
            <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Status</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Voice Recognition</span>
                <div className="flex items-center space-x-2">
                  <span className="status-indicator status-healthy"></span>
                  <span className="text-sm text-foreground">Active</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Microphone</span>
                <div className="flex items-center space-x-2">
                  <span className={`status-indicator ${isListening ? 'status-warning' : 'status-healthy'}`}></span>
                  <span className="text-sm text-foreground">
                    {isListening ? 'Recording' : 'Ready'}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Commands Today</span>
                <span className="text-sm font-medium text-foreground" data-testid="text-commands-count">
                  {commandHistory.length}
                </span>
              </div>
            </div>
          </div>
          
          {/* Help & Tips */}
          <div className="bg-accent/10 border border-accent/20 rounded-xl p-4">
            <div className="flex items-start space-x-3">
              <svg className="w-6 h-6 text-accent mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Voice Tips</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Speak clearly and at normal pace</li>
                  <li>• Use natural language commands</li>
                  <li>• Reduce background noise for better accuracy</li>
                  <li>• Wait for the "listening" indicator before speaking</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
