import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialisation en dehors du composant pour de meilleures performances
const API_KEY = "AIzaSyAB-zqI_fPjuJszBYL7V5M2RSAMwhKA21A";
const genAI = new GoogleGenerativeAI(API_KEY);

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([{ text: "Bonjour ! L'assistant AutoAssure est prêt. Comment puis-je vous aider ?", isBot: true }]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, [messages, isTyping]);

   const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage = input;
    setMessages(prev => [...prev, { text: userMessage, isBot: false }]);
    setInput('');
    setIsTyping(true);

    try {
        const res = await fetch("http://127.0.0.1:8000/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message: userMessage })
        });

        const data = await res.json();

        setMessages(prev => [...prev, { text: data.reply, isBot: true }]);

    } catch (error) {
        console.error(error);
        setMessages(prev => [...prev, { 
            text: "Erreur serveur 😢", 
            isBot: true 
        }]);
    } finally {
        setIsTyping(false);
    }
};

    return (
        <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000 }}>
            {/* Bulle flottante */}
            <div style={bubbleStyle} onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? '✕' : '💬'}
            </div>

            {/* Fenêtre de Chat */}
            {isOpen && (
                <div style={windowStyle}>
                    <div style={headerStyle}>Assistant AutoAssure</div>
                    
                    <div style={listStyle} ref={scrollRef}>
                        {messages.map((m, i) => (
                            <div key={i} style={m.isBot ? botMsgStyle : userMsgStyle}>
                                {m.text}
                            </div>
                        ))}
                        {isTyping && <div style={botMsgStyle}><i>L'IA réfléchit...</i></div>}
                    </div>

                    <form onSubmit={handleSend} style={inputArea}>
                        <input 
                            style={fieldStyle} 
                            value={input} 
                            onChange={(e) => setInput(e.target.value)} 
                            placeholder="Posez votre question..."
                            disabled={isTyping}
                        />
                        <button type="submit" style={isTyping ? disabledBtn : sendBtnStyle} disabled={isTyping}>
                            {isTyping ? '...' : 'Envoyer'}
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

// --- STYLES ---
const bubbleStyle = { width: '60px', height: '60px', backgroundColor: '#0056A6', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '24px', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' };
const windowStyle = { width: '350px', height: '480px', backgroundColor: '#fff', borderRadius: '15px', boxShadow: '0 5px 25px rgba(0,0,0,0.2)', display: 'flex', flexDirection: 'column', overflow: 'hidden', marginTop: '10px' };
const headerStyle = { backgroundColor: '#0056A6', color: '#fff', padding: '15px', fontWeight: 'bold', textAlign: 'center' };
const listStyle = { flex: 1, padding: '15px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', backgroundColor: '#fdfdfd' };
const botMsgStyle = { alignSelf: 'flex-start', backgroundColor: '#E8F1FF', padding: '10px 14px', borderRadius: '15px 15px 15px 0', fontSize: '14px', maxWidth: '85%', color: '#333', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' };
const userMsgStyle = { alignSelf: 'flex-end', backgroundColor: '#0056A6', color: '#fff', padding: '10px 14px', borderRadius: '15px 15px 0 15px', fontSize: '14px', maxWidth: '85%', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' };
const inputArea = { display: 'flex', padding: '12px', borderTop: '1px solid #eee', backgroundColor: '#fff' };
const fieldStyle = { flex: 1, border: 'none', outline: 'none', padding: '5px', fontSize: '14px' };
const sendBtnStyle = { background: 'none', border: 'none', color: '#0056A6', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px' };
const disabledBtn = { ...sendBtnStyle, color: '#ccc', cursor: 'not-allowed' };

export default Chatbot;