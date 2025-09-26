import React from 'react';
import { VapiWidget } from '@vapi-ai/client-sdk-react';

const VapiPhoneWidget: React.FC = () => {
  const handleCallStart = () => {
    console.log('Voice call started');
  };
  
  const handleCallEnd = () => {
    console.log('Voice call ended');
  };
  
  const handleMessage = (message: any) => {
    console.log('Message received:', message);
  };
  
  const handleError = (error: Error) => {
    console.error('Widget error:', error);
    
    // Show user-friendly error messages
    if (error.message.includes('microphone')) {
      alert('Please allow microphone access to use voice features.');
    } else if (error.message.includes('network')) {
      alert('Connection error. Please check your internet connection.');
    } else {
      alert('Something went wrong. Please try again.');
    }
  };

  return (
    <VapiWidget
      publicKey="0770b3cd-406d-4b60-8d61-6da8c079de81"
      assistantId="13ba35ef-b29b-40cf-a7b0-4326b325a680"
      mode="voice"
      theme="light"
      position="bottom-right"
      size="compact"
      radius="large"
      baseColor="#ffffff"
      accentColor="#3B82F6"
      buttonBaseColor="#3B82F6"
      buttonAccentColor="#ffffff"
      mainLabel="Talk with AI Assistant"
      startButtonText="Start Voice Call"
      endButtonText="End Call"
      emptyVoiceMessage="Click to start a voice conversation with our AI assistant"
      showTranscript={true}
      onCallStart={handleCallStart}
      onCallEnd={handleCallEnd}
      onMessage={handleMessage}
      onError={handleError}
    />
  );
};

export default VapiPhoneWidget;