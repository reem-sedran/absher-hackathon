import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Mic, Image as ImageIcon, X, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
  type?: "text" | "service-card";
  serviceData?: {
    title: string;
    description: string;
    value?: string;
    status?: string;
  };
}

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "أهلاً بك في مساعد أبشر",
      sender: "bot",
      timestamp: new Date(),
    },
    {
      id: "2",
      text: "هلا! معك أبشر بي... وش خدمتك اليوم؟",
      sender: "bot",
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const newUserMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate bot response logic
    setTimeout(() => {
      let botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: "عذرًا، لم أفهم طلبك تمامًا. هل يمكنك التوضيح أكثر؟",
        sender: "bot",
        timestamp: new Date(),
      };

      if (inputValue.includes("مخالفة") || inputValue.includes("تفاصيل")) {
        botResponse = {
          id: (Date.now() + 1).toString(),
          text: "كيف أعرف تفاصيل المخالفة اللي جاتني؟",
          sender: "user", // Simulate user asking this specific question as per design
          timestamp: new Date(),
        };
        
        // Add the actual bot answer after a short delay
        setTimeout(() => {
           const serviceResponse: Message = {
            id: (Date.now() + 2).toString(),
            text: "",
            sender: "bot",
            timestamp: new Date(),
            type: "service-card",
            serviceData: {
              title: "استعلام المخالفات المرورية",
              description: "هذي خدمة استعلام المخالفات المرورية. بدخّلك عليها مباشرة، وبتشوفين: رقم المخالفة - قيمتها - وسجل وقت تسجيلها.",
              status: "active"
            }
          };
          setMessages((prev) => [...prev, serviceResponse]);
          setIsTyping(false);
        }, 1000);
        
        setMessages((prev) => [...prev, botResponse]);
        return; // Return early to handle the double message flow
      }

      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-[600px] w-full max-w-md mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 relative">
      {/* Header */}
      <div className="bg-white p-4 flex items-center justify-between border-b border-gray-50 sticky top-0 z-10">
        <Button variant="ghost" size="icon" className="text-gray-400 hover:text-gray-600">
          <X className="h-6 w-6" />
        </Button>
        
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 bg-[#026644] rounded-full flex items-center justify-center mb-2 shadow-sm">
             {/* Absher Logo Placeholder - Using text for now or an icon */}
             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-8 h-8 text-white" strokeWidth="1.5">
               <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
             </svg>
          </div>
        </div>

        <Button variant="ghost" size="icon" className="text-gray-400 hover:text-gray-600">
          <Volume2 className="h-6 w-6" />
        </Button>
      </div>

      {/* Chat Area */}
      <ScrollArea className="flex-1 p-4 bg-gray-50/50">
        <div className="flex flex-col space-y-4 pb-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex w-full",
                msg.sender === "user" ? "justify-start" : "justify-end"
              )}
            >
              {msg.type === "service-card" ? (
                <div className="bg-[#026644] text-white p-5 rounded-2xl rounded-tl-none max-w-[85%] shadow-lg">
                  <h3 className="font-bold text-lg mb-2">{msg.serviceData?.title}</h3>
                  <p className="text-sm leading-relaxed opacity-90 mb-4">
                    {msg.serviceData?.description}
                  </p>
                  <Button className="w-full bg-white/20 hover:bg-white/30 text-white border-none rounded-xl py-6 font-medium transition-all">
                    الانتقال للخدمة
                  </Button>
                </div>
              ) : (
                <div
                  className={cn(
                    "px-5 py-3 rounded-2xl max-w-[80%] text-sm leading-relaxed shadow-sm",
                    msg.sender === "user"
                      ? "bg-gray-100 text-gray-800 rounded-tr-none"
                      : "bg-[#026644] text-white rounded-tl-none"
                  )}
                >
                  {msg.text}
                </div>
              )}
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-end">
              <div className="bg-[#026644] px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex items-center space-x-1 space-x-reverse">
                <div className="w-2 h-2 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          )}
          <div ref={scrollRef} />
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-gray-100">
        <div className="flex items-center gap-2 bg-gray-100 rounded-full px-2 py-2">
          <Button size="icon" variant="ghost" className="rounded-full text-gray-500 hover:bg-gray-200">
            <ImageIcon className="h-5 w-5" />
          </Button>
          <Button size="icon" variant="ghost" className="rounded-full text-gray-500 hover:bg-gray-200">
            <Mic className="h-5 w-5" />
          </Button>
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="اسأل عن أي شيء..."
            className="flex-1 bg-transparent border-none shadow-none focus-visible:ring-0 text-right placeholder:text-gray-400"
          />
          <Button 
            size="icon" 
            onClick={handleSendMessage}
            className={cn(
              "rounded-full transition-all duration-200",
              inputValue.trim() ? "bg-[#026644] hover:bg-[#005a3d] text-white" : "bg-gray-300 text-gray-500"
            )}
            disabled={!inputValue.trim()}
          >
            <Send className="h-4 w-4 rotate-180" /> {/* Rotated for RTL feel */}
          </Button>
        </div>
      </div>
    </div>
  );
}
