import React, { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Textarea } from './ui/textarea';
import { mockData } from '../mock/data';

export const WhatsAppChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const sendMessage = () => {
    if (message.trim()) {
      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${mockData.contact.whatsapp}?text=${encodedMessage}`;
      window.open(whatsappUrl, '_blank');
      setMessage('');
      setIsOpen(false);
    }
  };

  const sendDefaultMessage = () => {
    const encodedMessage = encodeURIComponent(mockData.whatsappChat.defaultMessage);
    const whatsappUrl = `https://wa.me/${mockData.contact.whatsapp}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <>
      {/* Chat Box */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 animate-in slide-in-from-bottom-4 fade-in-0 duration-300">
          <Card className="w-80 md:w-96 shadow-2xl border-0 bg-white">
            <CardHeader className="bg-[#25D366] text-white rounded-t-lg">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">
                  {mockData.whatsappChat.chatTitle}
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleChat}
                  className="text-white hover:bg-white/20 h-6 w-6 p-0"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-3">
                <Textarea
                  placeholder={mockData.whatsappChat.placeholder}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="resize-none h-20 border-gray-200"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage();
                    }
                  }}
                />
                <div className="flex gap-2">
                  <Button
                    onClick={sendMessage}
                    className="flex-1 bg-[#25D366] hover:bg-[#20BD5A] text-white transition-all duration-200 hover:scale-105"
                    disabled={!message.trim()}
                  >
                    <Send className="h-4 w-4 mr-2" />
                    {mockData.whatsappChat.sendButton}
                  </Button>
                </div>
                <div className="border-t pt-2">
                  <Button
                    onClick={sendDefaultMessage}
                    variant="outline"
                    className="w-full text-sm text-gray-600 hover:text-gray-800 border-gray-200"
                  >
                    Konsultasi Gratis
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={toggleChat}
          className="h-14 w-14 rounded-full bg-[#25D366] hover:bg-[#20BD5A] shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 animate-in fade-in-0 bounce-in-50 delay-1000"
        >
          <MessageCircle className="h-6 w-6 text-white" />
        </Button>
      </div>
    </>
  );
};

export default WhatsAppChat;