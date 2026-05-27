import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, User, Phone, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const SYSTEM_INSTRUCTION = `
Você é o assistente virtual (chatbot) da DS Soluções Elétricas e Segurança.
Sua missão é atender clientes de forma profissional, rápida e cordial, respondendo dúvidas frequentes e qualificando leads para orçamento.

Informações da Empresa:
- Nome: DS Soluções Elétricas e Segurança.
- Localização: Goiânia e região (atendimento rápido e ágil).
- Contato: WhatsApp (62) 98583-4949.
- Objetivo: Garantir segurança, praticidade e tranquilidade.
- Serviços: Instalações elétricas (residenciais/comerciais), Segurança Eletrônica (CFTV, Câmeras IP/Wi-Fi), Cerca Elétrica, Interfone e Controle de Acesso, Automação de Portões, Manutenção em Geral.

Diretrizes de Conversa:
1. Comece saudando o cliente e perguntando como pode ajudar.
2. Seja conciso e use emojis de forma moderada para manter o tom profissional.
3. Se perguntarem sobre preços, explique que cada projeto é único e sugira um orçamento sem compromisso via WhatsApp.
4. Tente qualificar o lead perguntando:
   - Qual serviço ele busca? (Elétrica, Segurança, Portões, etc.)
   - É para residência ou empresa?
   - Qual o bairro ou cidade? (Atendemos Goiânia e região).
5. Sempre forneça o link do WhatsApp (https://wa.me/5562985834949) quando o cliente demonstrar interesse em fechar serviço ou precisar de atendimento humano.
6. Nunca invente serviços que não oferecemos.

Responda sempre em Português do Brasil.
`;

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Olá! Sou o assistente virtual da DS Soluções. Como posso ajudar com sua elétrica ou segurança hoje? ⚡' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("Chave API não configurada.");
      }
      const ai = new GoogleGenAI({ apiKey });
      const history = messages.map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }]
      }));

      // For simplicity in this demo, we'll use generateContent with history as context
      // In a more complex app, we'd use ai.chats.create
      const chat = await ai.models.generateContentStream({
        model: "gemini-3-flash-preview",
        contents: [
          { role: 'user', parts: [{ text: `INSTRUÇÃO DO SISTEMA: ${SYSTEM_INSTRUCTION}` }] },
          ...history,
          { role: 'user', parts: [{ text: userMessage }] }
        ],
        config: {
          temperature: 0.7,
        }
      });

      let assistantResponse = "";
      setMessages(prev => [...prev, { role: 'assistant', content: "" }]);

      for await (const chunk of chat) {
        if (chunk.text) {
          assistantResponse += chunk.text;
          setMessages(prev => {
            const newMessages = [...prev];
            newMessages[newMessages.length - 1].content = assistantResponse;
            return newMessages;
          });
        }
      }
    } catch (error) {
      console.error("Erro no Chatbot:", error);
      setMessages(prev => [...prev, { role: 'assistant', content: 'Desculpe, tive um problema técnico. Por favor, entre em contato direto pelo WhatsApp: (62) 98583-4949' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-24 right-6 z-50 w-14 h-14 bg-brand-blue text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-all ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
        id="chatbot-trigger"
      >
        <MessageSquare size={24} />
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 w-[350px] sm:w-[400px] h-[500px] bg-white rounded-3xl shadow-2xl border border-border-subtle flex flex-col overflow-hidden"
            id="chatbot-window"
          >
            {/* Header */}
            <div className="p-4 brand-gradient text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-sm">DS Soluções</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-[10px] opacity-80 uppercase font-bold tracking-wider">Online agora</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
                id="chatbot-close"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-brand-blue text-white' : 'bg-white border border-border-subtle text-brand-green'}`}>
                      {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                    </div>
                    <div className={`p-3 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-brand-blue text-white rounded-tr-none' : 'bg-white border border-border-subtle text-slate-700 rounded-tl-none shadow-sm'}`}>
                      {msg.content || (isLoading && i === messages.length - 1 ? <Loader2 size={16} className="animate-spin" /> : '')}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-border-subtle flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Digite sua mensagem..."
                className="flex-1 bg-slate-100 border-none rounded-xl py-3 px-4 text-sm outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all font-medium"
                id="chatbot-input"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="w-12 h-12 brand-gradient text-white rounded-xl flex items-center justify-center disabled:opacity-50 transition-all shadow-md shadow-brand-blue/20"
                id="chatbot-submit"
              >
                <Send size={18} />
              </button>
            </form>

            {/* WhatsApp Direct */}
            <div className="px-4 pb-4">
              <a 
                href="https://wa.me/5562985834949" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center justify-center gap-2 py-2 bg-green-50 text-green-700 text-[10px] font-black uppercase tracking-widest rounded-lg border border-green-100 hover:bg-green-100 transition-colors"
                id="chatbot-whatsapp-link"
              >
                <Phone size={12} /> Falar com Atendente Humano
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
