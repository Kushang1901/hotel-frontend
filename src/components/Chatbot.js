"use client";

import React, { useState, useEffect, useRef } from "react";

const QUICK_SUGGESTIONS = [
  "Room prices",
  "Check-in & check-out time",
  "Is a Deluxe room available tomorrow?",
  "Parking & WiFi policy",
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [userInput, setUserInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "🙏 Namaste & Welcome to **Hotel Devang Dwarka**! How can I help you with room availability, prices, policies, or bookings today?",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const sessionIdRef = useRef(null);

  // Initialize session ID
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (!sessionIdRef.current) {
        sessionIdRef.current = window.crypto?.randomUUID
          ? window.crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
      }
    }
  }, []);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const sendMessage = async (overrideText) => {
    const text = (typeof overrideText === "string" ? overrideText : userInput).trim();
    if (!text || isTyping) return;

    // Append user message
    const newMessages = [...messages, { role: "user", content: text }];
    setMessages(newMessages);
    if (typeof overrideText !== "string") setUserInput("");
    setIsTyping(true);

    // Determine API Base
    const defaultApi = "https://devang-inventory.vercel.app";
    const apiBase = (process.env.NEXT_PUBLIC_INVENTORY_API_URL || defaultApi).replace(/\/+$/, "");

    try {
      const response = await fetch(`${apiBase}/api/public/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: sessionIdRef.current,
          userMessage: text,
          messages: newMessages.slice(1), // exclude initial welcome message
          mode: "guest"
        })
      });

      const data = await response.json().catch(() => null);
      setIsTyping(false);

      if (!response.ok || !data?.success) {
        throw new Error(data?.error || "Assistant request failed");
      }

      if (data.sessionId) {
        sessionIdRef.current = data.sessionId;
      }

      const reply = data.reply || "I’m here to help with live hotel information.";
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (err) {
      console.error("Chat error:", err);
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I could not reach the live hotel assistant right now. Please try again in a moment or call us at **+91 98244 02132**."
        }
      ]);
    }
  };

  const formatMessageContent = (content) => {
    const lines = String(content || "").split("\n");
    return lines.map((line, idx) => {
      const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
      const renderedLine = parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return <strong key={i}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
          return <em key={i}>{part.slice(1, -1)}</em>;
        }
        return part;
      });
      return (
        <span key={idx}>
          {renderedLine}
          {idx < lines.length - 1 && <br />}
        </span>
      );
    });
  };

  return (
    <>
      <div className={`chat-container ${isOpen ? "show" : ""}`} id="chatBox">
        <div className="chat-header">
          <div className="chat-header-title">
            <span className="chat-status-dot" />
            <span>Hotel Devang Assistant</span>
          </div>
          <div className="chat-header-actions">
            <div className="contact-icons">
              <a href="tel:+919824402132" aria-label="Call Hotel Devang">
                <i className="fas fa-phone-alt"></i>
              </a>
              <a href="mailto:info@hoteldevang.com" aria-label="Email Hotel Devang">
                <i className="fas fa-envelope"></i>
              </a>
              <a href="https://wa.me/919824402132" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Hotel Devang">
                <i className="fab fa-whatsapp"></i>
              </a>
            </div>
            <button onClick={toggleChat} aria-label="Close chat">✕</button>
          </div>
        </div>

        <div className="chat-messages" id="chatMessages">
          {messages.map((msg, index) => (
            <div key={index} className={msg.role === "user" ? "user-message" : "bot-message"}>
              {formatMessageContent(msg.content)}
            </div>
          ))}
          {messages.length === 1 && !isTyping && (
            <div className="chat-quick-replies">
              {QUICK_SUGGESTIONS.map((label) => (
                <button
                  key={label}
                  type="button"
                  className="chat-quick-chip"
                  onClick={() => sendMessage(label)}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
          {isTyping && (
            <div className="bot-message typing-indicator">
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input">
          <input
            type="text"
            id="userInput"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Ask about rooms, prices, dates…"
            onKeyDown={handleKeyDown}
            disabled={isTyping}
            aria-label="Chat message"
          />
          <button onClick={() => sendMessage()} disabled={isTyping || !userInput.trim()} aria-label="Send message">
            Send
          </button>
        </div>
      </div>

      <button className="chat-toggle" onClick={toggleChat} aria-label="Toggle Chat">
        <i className="fas fa-comments"></i>
      </button>
    </>
  );
}
