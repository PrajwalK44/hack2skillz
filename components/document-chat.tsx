"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, Send, Bot, User } from "lucide-react"

interface Message {
  id: string
  type: "user" | "ai"
  content: string
  timestamp: Date
}

interface DocumentChatProps {
  documentName: string
}

const suggestedQuestions = [
  "What happens if I miss a payment?",
  "Can I work remotely?",
  "How much notice is required for termination?",
  "What are the non-compete restrictions?",
  "Are there any hidden fees?",
]

export function DocumentChat({ documentName }: DocumentChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "ai",
      content: `Hi! I'm your Legal Guardian AI. I've analyzed your ${documentName} and I'm ready to answer any questions you have about it. What would you like to know?`,
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: getAIResponse(content),
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiResponse])
      setIsLoading(false)
    }, 1500)
  }

  const getAIResponse = (question: string): string => {
    const lowerQuestion = question.toLowerCase()
    if (lowerQuestion.includes("payment") || lowerQuestion.includes("miss")) {
      return "According to Section 4.2 of your contract, if you miss a payment by more than 15 days, you'll be charged a $50 late fee. After 30 days, the landlord can begin eviction proceedings. I recommend setting up automatic payments to avoid this situation."
    }
    if (lowerQuestion.includes("remote") || lowerQuestion.includes("work from home")) {
      return "Your employment agreement includes a flexible work arrangement clause in Section 3.1. You're allowed to work remotely up to 3 days per week with manager approval. Full remote work requires written approval from HR."
    }
    if (lowerQuestion.includes("termination") || lowerQuestion.includes("notice")) {
      return "The termination clause in Section 7.1 states that either party can terminate the agreement with 2 weeks' written notice. This is shorter than the typical 30-day notice period in similar contracts."
    }
    if (lowerQuestion.includes("non-compete") || lowerQuestion.includes("compete")) {
      return "The non-compete clause in Section 8.2 prevents you from working for competitors for 24 months after leaving. This is longer than the industry standard of 12 months and may limit your career options. Consider negotiating this down."
    }
    return "I understand your question about the contract. Based on my analysis, I can provide specific details about any clause or term. Could you be more specific about which section or aspect you'd like me to explain?"
  }

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Chat Interface */}
      <div className="lg:col-span-2">
        <Card className="h-[600px] flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Ask Questions About Your Document
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto space-y-4 mb-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.type === "user" ? "justify-end" : "justify-start"}`}
                >
                  {message.type === "ai" && (
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Bot className="h-4 w-4 text-primary" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      message.type === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                  </div>
                  {message.type === "user" && (
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Bot className="h-4 w-4 text-primary" />
                  </div>
                  <div className="bg-muted p-3 rounded-lg">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-100"></div>
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-200"></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <Input
                placeholder="Ask a question about your document..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage(inputValue)}
                disabled={isLoading}
              />
              <Button onClick={() => handleSendMessage(inputValue)} disabled={isLoading || !inputValue.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Suggested Questions */}
      <div>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Suggested Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {suggestedQuestions.map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="w-full text-left justify-start h-auto p-3 bg-transparent"
                  onClick={() => handleSendMessage(question)}
                >
                  <span className="text-sm">{question}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-lg">Quick Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <Badge variant="secondary" className="text-xs">
                  TIP
                </Badge>
                <p className="text-muted-foreground">Ask specific "what if" scenarios to understand implications</p>
              </div>
              <div className="flex items-start gap-2">
                <Badge variant="secondary" className="text-xs">
                  TIP
                </Badge>
                <p className="text-muted-foreground">
                  Reference specific sections or clauses for detailed explanations
                </p>
              </div>
              <div className="flex items-start gap-2">
                <Badge variant="secondary" className="text-xs">
                  TIP
                </Badge>
                <p className="text-muted-foreground">Ask about industry standards to compare your contract</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
