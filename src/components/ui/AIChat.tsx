import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, Send, User, X, MessageCircle } from "lucide-react";

interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
}

const AIChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Hi! I'm your AI real estate assistant. I can help you find properties, answer questions about the market, or provide personalized recommendations. How can I help you today?",
      sender: "ai",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: "user",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: getAIResponse(inputValue),
        sender: "ai",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const getAIResponse = (input: string): string => {
    const lowercaseInput = input.toLowerCase();
    
    if (lowercaseInput.includes("price") || lowercaseInput.includes("cost")) {
      return "Based on current market trends, I can help you understand pricing in different areas. What's your budget range and preferred location?";
    }
    
    if (lowercaseInput.includes("apartment") || lowercaseInput.includes("house")) {
      return "Great! I can show you some excellent properties. Are you looking to buy or rent? And what's your preferred location and budget?";
    }
    
    if (lowercaseInput.includes("location") || lowercaseInput.includes("area")) {
      return "I can provide insights about different neighborhoods including schools, transportation, amenities, and market trends. Which area interests you?";
    }
    
    if (lowercaseInput.includes("investment") || lowercaseInput.includes("roi")) {
      return "Real estate investment is a great choice! I can analyze market trends and suggest properties with good ROI potential. What's your investment budget and timeline?";
    }
    
    return "I understand you're looking for real estate assistance. I can help with property search, market analysis, price predictions, and neighborhood insights. Could you provide more details about what you're looking for?";
  };

  const suggestedQuestions = [
    "Show me apartments under $500k",
    "What's the market trend in downtown?",
    "Find me investment properties",
    "Best family neighborhoods nearby"
  ];

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 rounded-full w-14 h-14 shadow-glow hover:shadow-elegant transition-all duration-300 z-50"
        variant="hero"
        size="icon"
      >
        <MessageCircle className="w-6 h-6" />
      </Button>
    );
  }

  return (
    <Card className="fixed bottom-6 right-6 w-96 h-[500px] shadow-glow flex flex-col z-50">
      <CardHeader className="pb-2 bg-gradient-hero bg-blue-200 text-blue-700 rounded-t-lg">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Bot className="w-5 h-5" />
            AI Assistant
          </CardTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(false)}
            className="text-blue-600 hover:bg-blue-50 rounded-full"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0">
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.sender === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {message.sender === "ai" && <Bot className="w-4 h-4 mt-0.5" />}
                    {message.sender === "user" && <User className="w-4 h-4 mt-0.5" />}
                    <p className="text-sm">{message.content}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {messages.length === 1 && (
            <div className="mt-6 space-y-2">
              <p className="text-sm text-muted-foreground mb-3">Try asking:</p>
              {suggestedQuestions.map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="w-full justify-start text-left h-auto p-2 text-sm"
                  onClick={() => setInputValue(question)}
                >
                  {question}
                </Button>
              ))}
            </div>
          )}
        </ScrollArea>

        <div className="p-4 border-t border-border">
          <div className="flex gap-2">
            <Input
              placeholder="Ask about properties, prices, areas..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              className="flex-1"
            />
            <Button onClick={handleSendMessage} size="icon" variant="default">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AIChat;