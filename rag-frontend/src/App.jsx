import { useState, useEffect, useRef } from "react";
import axios from "axios";
import ReactMarkdown from 'react-markdown';

function App() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Load messages from localStorage on component mount
  useEffect(() => {
    const savedMessages = localStorage.getItem('chatMessages');
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    }
  }, []);

  // Save messages to localStorage whenever they change
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('chatMessages', JSON.stringify(messages));
    }
  }, [messages]);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const sendMessage = async () => {
    if (!question.trim()) return;

    const userMsg = { type: "user", text: question };
    setMessages(prev => [...prev, userMsg]);
    setQuestion("");
    setLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:8000/chat", {
        question: question
      });

      const botMsg = { type: "bot", text: res.data.answer };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        { type: "bot", text: "Error talking to server" }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([]);
    localStorage.removeItem('chatMessages');
  };

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      width: "100vw",
      height: "100vh",
      background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #7e22ce 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      margin: 0,
      padding: 0
    }}>
      <div style={{
        width: "100%",
        maxWidth: "650px",
        background: "linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)",
        borderRadius: window.innerWidth <= 768 ? "0" : "24px",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255,255,255,0.1)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        height: window.innerWidth <= 768 ? "100vh" : "750px",
        border: window.innerWidth <= 768 ? "none" : "1px solid rgba(255, 255, 255, 0.2)",
        margin: window.innerWidth <= 768 ? "0" : "20px"
      }}>
        {/* Header */}
        <div style={{
          background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #7e22ce 100%)",
          padding: window.innerWidth <= 768 ? "20px 16px" : "28px",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid rgba(255,255,255,0.1)"
        }}>
          <div style={{ flex: 1 }}>
            <h2 style={{ 
              margin: 0, 
              fontSize: window.innerWidth <= 768 ? "20px" : "26px",
              fontWeight: "700",
              letterSpacing: "-0.5px",
              textShadow: "0 2px 4px rgba(0,0,0,0.1)"
            }}>
              🤖 IT Support Assistant
            </h2>
            <p style={{ 
              margin: "8px 0 0 0", 
              opacity: 0.95, 
              fontSize: window.innerWidth <= 768 ? "12px" : "14px",
              fontWeight: "400",
              display: window.innerWidth <= 480 ? "none" : "block"
            }}>
              Your intelligent IT companion
            </p>
          </div>
          {messages.length > 0 && (
            <button
              onClick={clearChat}
              style={{
                background: "rgba(255,255,255,0.15)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.2)",
                color: "white",
                padding: window.innerWidth <= 768 ? "8px 12px" : "0px 0px 0px 0px",
                borderRadius: "12px",
                cursor: "pointer",
                fontSize: window.innerWidth <= 768 ? "12px" : "24px",
                fontWeight: "600",
                transition: "all 0.3s ease",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                whiteSpace: "nowrap"
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(255,255,255,0.25)";
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "rgba(255,255,255,0.15)";
                e.target.style.transform = "translateY(0)";
              }}
            >
              {window.innerWidth <= 480 ? "🗑️" : "🔄"}
            </button>
          )}
        </div>

        {/* Messages */}
        <div style={{
          flex: 1,
          padding: window.innerWidth <= 768 ? "16px" : "28px",
          overflowY: "auto",
          background: "linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)"
        }}>
          {messages.length === 0 ? (
            <div style={{
              textAlign: "center",
              color: "#64748b",
              marginTop: window.innerWidth <= 768 ? "40px" : "80px"
            }}>
              <div style={{ 
                fontSize: window.innerWidth <= 768 ? "48px" : "64px",
                marginBottom: window.innerWidth <= 768 ? "12px" : "20px",
                filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.1))"
              }}>
                💬
              </div>
              <p style={{ 
                fontSize: window.innerWidth <= 768 ? "16px" : "18px",
                fontWeight: "500",
                color: "#475569"
              }}>
                Start your conversation
              </p>
              <p style={{
                fontSize: window.innerWidth <= 768 ? "13px" : "14px",
                color: "#94a3b8",
                marginTop: "8px",
                padding: "0 20px"
              }}>
                Ask me anything about IT support
              </p>
            </div>
          ) : (
            <>
              {messages.map((msg, i) => (
                <div key={i} style={{
                  display: "flex",
                  justifyContent: msg.type === "user" ? "flex-end" : "flex-start",
                  marginBottom: window.innerWidth <= 768 ? "12px" : "20px",
                  animation: "slideIn 0.3s ease-out"
                }}>
                  <div style={{
                    maxWidth: window.innerWidth <= 768 ? "85%" : "75%",
                    padding: window.innerWidth <= 768 ? "12px 16px" : "16px 20px",
                    borderRadius: msg.type === "user" ? "20px 20px 4px 20px" : "20px 20px 20px 4px",
                    background: msg.type === "user" 
                      ? "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)"
                      : "linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)",
                    color: msg.type === "user" ? "white" : "#1e293b",
                    boxShadow: msg.type === "user"
                      ? "0 8px 16px rgba(37, 99, 235, 0.3)"
                      : "0 4px 12px rgba(0,0,0,0.08)",
                    wordWrap: "break-word",
                    border: msg.type === "user" ? "none" : "1px solid #e2e8f0",
                    position: "relative"
                  }}>
                    <div style={{
                      fontSize: "10px",
                      fontWeight: "700",
                      marginBottom: "8px",
                      opacity: msg.type === "user" ? 0.9 : 0.6,
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px"
                    }}>
                      {msg.type === "user" ? (
                        <>
                          <span style={{
                            width: "8px",
                            height: "8px",
                            borderRadius: "50%",
                            background: "rgba(255,255,255,0.8)",
                            display: "inline-block"
                          }}></span>
                          You
                        </>
                      ) : (
                        <>
                          <span style={{
                            width: "8px",
                            height: "8px",
                            borderRadius: "50%",
                            background: "#10b981",
                            display: "inline-block"
                          }}></span>
                          Assistant
                        </>
                      )}
                    </div>
                    <div style={{ 
                      fontSize: window.innerWidth <= 768 ? "14px" : "15px",
                      lineHeight: "1.6",
                      fontWeight: "400"
                    }}>
                      <ReactMarkdown>{msg.text}</ReactMarkdown>
                    </div>
                  </div>
                </div>
              ))}
              {loading && (
                <div style={{
                  display: "flex",
                  justifyContent: "flex-start",
                  marginBottom: window.innerWidth <= 768 ? "12px" : "20px"
                }}>
                  <div style={{
                    padding: window.innerWidth <= 768 ? "12px 16px" : "16px 20px",
                    borderRadius: "20px 20px 20px 4px",
                    background: "linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                    border: "1px solid #e2e8f0"
                  }}>
                    <div style={{
                      display: "flex",
                      gap: "6px",
                      alignItems: "center"
                    }}>
                      <div style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
                        animation: "bounce 1.4s infinite ease-in-out"
                      }}></div>
                      <div style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
                        animation: "bounce 1.4s infinite ease-in-out 0.2s"
                      }}></div>
                      <div style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
                        animation: "bounce 1.4s infinite ease-in-out 0.4s"
                      }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Input */}
        <div style={{
          padding: window.innerWidth <= 768 ? "16px" : "24px",
          background: "linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)",
          borderTop: "1px solid #e2e8f0",
          boxShadow: "0 -4px 6px -1px rgba(0, 0, 0, 0.05)"
        }}>
          <div style={{
            display: "flex",
            gap: window.innerWidth <= 768 ? "8px" : "12px",
            alignItems: "center",
            flexDirection: window.innerWidth <= 480 ? "column" : "row"
          }}>
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your IT question..."
              disabled={loading}
              style={{
                flex: 1,
                width: window.innerWidth <= 480 ? "100%" : "auto",
                padding: window.innerWidth <= 768 ? "14px 16px" : "16px 20px",
                border: "2px solid #cbd5e1",
                borderRadius: "16px",
                fontSize: window.innerWidth <= 768 ? "14px" : "15px",
                outline: "none",
                transition: "all 0.3s ease",
                background: loading ? "#f1f5f9" : "white",
                color: "#1e293b",
                fontWeight: "400"
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#2563eb";
                e.target.style.boxShadow = "0 0 0 3px rgba(37, 99, 235, 0.1)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#cbd5e1";
                e.target.style.boxShadow = "none";
              }}
            />
            <button
              onClick={sendMessage}
              disabled={loading || !question.trim()}
              style={{
                width: window.innerWidth <= 480 ? "100%" : "auto",
                padding: window.innerWidth <= 768 ? "14px 24px" : "16px 32px",
                background: loading || !question.trim() 
                  ? "linear-gradient(135deg, #cbd5e1 0%, #94a3b8 100%)"
                  : "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
                color: "white",
                border: "none",
                borderRadius: "16px",
                fontSize: window.innerWidth <= 768 ? "14px" : "15px",
                fontWeight: "700",
                cursor: loading || !question.trim() ? "not-allowed" : "pointer",
                transition: "all 0.3s ease",
                boxShadow: loading || !question.trim() 
                  ? "none" 
                  : "0 8px 16px rgba(37, 99, 235, 0.3)",
                letterSpacing: "0.3px",
                whiteSpace: "nowrap"
              }}
              onMouseEnter={(e) => {
                if (!loading && question.trim()) {
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow = "0 12px 20px rgba(37, 99, 235, 0.4)";
                }
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = loading || !question.trim() 
                  ? "none" 
                  : "0 8px 16px rgba(37, 99, 235, 0.3)";
              }}
            >
              {loading ? "⏳ Sending..." : "🚀 Send"}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        body {
          margin: 0;
          padding: 0;
          overflow: hidden;
        }
        
        @keyframes bounce {
          0%, 80%, 100% {
            transform: scale(0);
            opacity: 0.5;
          }
          40% {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        /* Mobile scrollbar styling */
        div::-webkit-scrollbar {
          width: 6px;
        }
        
        div::-webkit-scrollbar-track {
          background: transparent;
        }
        
        div::-webkit-scrollbar-thumb {
          background: rgba(148, 163, 184, 0.5);
          border-radius: 3px;
        }
        
        div::-webkit-scrollbar-thumb:hover {
          background: rgba(148, 163, 184, 0.7);
        }
      `}</style>
    </div>
  );
}

export default App;