import { motion } from 'motion/react';
import React, { useState, Suspense, FormEvent } from 'react';
import { Zap, Shield, Phone, Mail, MapPin, Menu, X, ArrowRight, CheckCircle2, Tv, Camera, Radio, Terminal, Map as MapIcon, Loader2 } from 'lucide-react';

const Map = React.lazy(() => import('./Map'));

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-border-subtle bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-blue rounded-lg flex items-center justify-center shadow-md shadow-brand-blue/20">
            <Zap className="text-white fill-white" size={24} />
          </div>
          <div>
            <span className="text-xl font-display font-black text-slate-900 leading-none block uppercase tracking-tight">DS SOLUÇÕES</span>
            <span className="text-[10px] font-semibold text-brand-blue tracking-[0.15em] uppercase italic">Elétrica & Segurança</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-wider text-slate-500">
          <a href="#inicio" className="text-brand-blue">Início</a>
          <a href="#servicos" className="hover:text-brand-blue transition-colors">Serviços</a>
          <a href="#sobre" className="hover:text-brand-blue transition-colors">Sobre</a>
          <a href="#contato" className="px-6 py-2.5 bg-brand-blue text-white rounded font-bold hover:bg-blue-800 transition-all shadow-lg shadow-brand-blue/20">Orçamento</a>
        </div>

        <button className="md:hidden text-slate-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-border-subtle p-6 flex flex-col gap-4 shadow-xl"
        >
          <a href="#inicio" onClick={() => setIsOpen(false)} className="py-2 text-lg font-semibold">Início</a>
          <a href="#servicos" onClick={() => setIsOpen(false)} className="py-2 text-lg font-semibold">Serviços</a>
          <a href="#sobre" onClick={() => setIsOpen(false)} className="py-2 text-lg font-semibold">Sobre</a>
          <a href="#contato" onClick={() => setIsOpen(false)} className="py-2 text-lg font-bold text-brand-blue">Solicitar Orçamento</a>
        </motion.div>
      )}
    </nav>
  );
}

export function Hero() {
  return (
    <section id="inicio" className="relative pt-32 pb-20 overflow-hidden bg-surface-light min-h-[85vh] flex items-center">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1D4ED8 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-4 py-1.5 bg-green-100 text-brand-green text-xs font-extrabold uppercase rounded-full mb-8 tracking-widest">
            Atendimento Rápido em Goiânia e Região
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.05] mb-8 text-slate-900">
            Segurança e qualidade para sua <span className="text-brand-green italic">casa e empresa.</span>
          </h1>
          <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
            Soluções elétricas e de segurança eletrônica com confiança e profissionalismo. Atendemos residências, comércios e condomínios.
          </p>
          <div className="flex flex-col sm:flex-row gap-5">
            <a href="https://wa.me/5562985834949" target="_blank" rel="noreferrer" className="px-10 py-4 brand-gradient text-white rounded font-bold text-center hover:shadow-xl hover:shadow-brand-blue/30 transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-blue/20 tracking-wide uppercase text-sm">
              Orçamento via WhatsApp <ArrowRight size={18} />
            </a>
            <a href="#servicos" className="px-10 py-4 bg-white border-2 border-slate-200 text-slate-700 rounded font-bold text-center hover:bg-slate-50 transition-all uppercase tracking-wide text-sm shadow-sm">
              Ver Serviços
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="aspect-[4/5] md:aspect-square bg-white p-4 rounded-3xl border border-border-subtle overflow-hidden professional-shadow rotate-1">
            <div className="w-full h-full rounded-2xl overflow-hidden relative group">
              <img 
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=70&w=1000&auto=format&fit=crop" 
                alt="Trabalho Elétrico" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-brand-blue/10 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            </div>
          </div>
          
          {/* Accent Badge */}
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl border border-border-subtle professional-shadow max-w-[180px] -rotate-2">
            <Shield className="text-brand-green mb-2" size={24} />
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter mb-1">Certificação</p>
            <p className="text-sm font-bold text-slate-800 leading-tight">Empresa credenciada NR10 e NR12</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Services() {
  const services = [
    {
      title: "Serviços Elétricos",
      desc: "Instalações e manutenções em geral para garantir o bom funcionamento da sua rede elétrica.",
      icon: <Zap className="text-brand-blue" />,
      items: ["Instalações Residenciais", "Quadros de Distribuição", "Troca de Fiação", "Tomadas e Interruptores"]
    },
    {
      title: "Segurança Eletrônica",
      desc: "Sistemas modernos de monitoramento CFTV com acesso remoto direto pelo seu celular.",
      icon: <Camera className="text-brand-green" />,
      items: ["Instalação de Câmeras", "DVR e Acesso Remoto", "Câmeras Wi-Fi", "Suporte Técnico"]
    },
    {
      title: "Cerca Elétrica",
      desc: "Proteção perimetral de alta qualidade para sua residência ou estabelecimento comercial.",
      icon: <Shield className="text-brand-green" />,
      items: ["Instalação Completa", "Manutenção e Reparos", "Equipamentos Premium", "Ajustes de Tensão"]
    },
    {
      title: "Interfone e Acesso",
      desc: "Sistemas de comunicação e controle de entrada para praticidade e segurança.",
      icon: <Radio className="text-brand-blue" />,
      items: ["Interfones Residenciais", "Comunicação Predial", "Fechaduras Elétricas", "Controle de Acesso"]
    },
    {
      title: "Automação de Portões",
      desc: "Instalação e manutenção de motores para facilitar sua entrada e saída diária.",
      icon: <ArrowRight className="text-brand-blue" />,
      items: ["Instalação de Motores", "Automatização Manual", "Ajustes e Regulagens", "Manutenção Preventiva"]
    }
  ];

  return (
    <section id="servicos" className="py-24 bg-white border-y border-border-subtle">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-brand-blue font-bold text-sm tracking-widest uppercase mb-4 block">O que fazemos</span>
            <h2 className="text-3xl md:text-5xl font-black">Nossas Soluções</h2>
          </div>
          <div className="max-w-md text-slate-500 text-sm leading-relaxed">
            Oferecemos um catálogo completo de serviços para cuidar da sua infraestrutura elétrica e sistemas de proteção.
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 bg-white border border-border-subtle rounded-3xl hover:border-brand-blue/30 hover:shadow-2xl hover:shadow-brand-blue/5 transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/5 rounded-bl-full translate-x-12 -translate-y-12 group-hover:translate-x-8 group-hover:-translate-y-8 transition-transform"></div>
              
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 border border-border-subtle group-hover:scale-110 group-hover:bg-brand-blue/5 transition-all">
                {s.icon}
              </div>
              <h3 className="text-xl font-black mb-4 text-slate-800">{s.title}</h3>
              <p className="text-slate-500 mb-8 text-sm leading-relaxed">
                {s.desc}
              </p>
              <div className="space-y-3">
                {s.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-xs font-bold text-slate-400 uppercase tracking-tighter">
                    <CheckCircle2 size={14} className="text-brand-green" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SecuritySection() {
  return (
    <section id="seguranca" className="py-24 relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 md:order-1 relative"
          >
            <div className="relative aspect-video bg-slate-100 rounded-3xl border border-border-subtle overflow-hidden professional-shadow">
               <img 
                src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=70&w=1000&auto=format&fit=crop" 
                alt="Sistemas de Segurança" 
                loading="lazy"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/40 to-transparent"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="p-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-full shadow-2xl">
                  <Shield className="text-white" size={48} />
                </div>
              </div>
              <div className="absolute top-6 left-6 flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-sm shadow-green-500/50"></div>
                <span className="px-2 py-1 bg-black/40 backdrop-blur-sm text-[10px] text-white font-black rounded uppercase tracking-widest">Servidor Ativo</span>
              </div>
            </div>
            
            {/* Decorative element */}
            <div className="absolute -z-10 -bottom-10 -right-10 w-40 h-40 bg-brand-green opacity-5 rounded-full blur-3xl"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <span className="text-brand-green font-bold text-sm tracking-widest uppercase mb-4 block underline decoration-brand-green/20 underline-offset-8">Tecnologia de Vigilância</span>
            <h2 className="text-3xl md:text-5xl font-black mb-8 text-slate-900 leading-tight">Proteção Inteligente para o seu Patrimônio</h2>
            <p className="text-lg text-slate-500 mb-10 leading-relaxed">
              Implementamos protocolos de segurança robustos com monitoramento em tempo real, garantindo tranquilidade absoluta para sua família ou empresa.
            </p>

            <div className="space-y-4">
              {[
                { icon: <Camera size={20} />, title: "Câmeras e CFTV IP", text: "Monitoramento 4K com inteligência artificial e detecção de movimento humana." },
                { icon: <Shield size={20} />, title: "Alarmes e Cercas", text: "Sistemas perimetrais homologados com acionamento silencioso e integração móvel." },
                { icon: <Radio size={20} />, title: "Interfonia & PABX", text: "Controle de acesso premium com biometria facial e comunicação criptografada." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-border-subtle group">
                  <div className="flex-shrink-0 w-12 h-12 bg-white border border-border-subtle rounded-xl flex items-center justify-center text-brand-green group-hover:brand-gradient group-hover:text-white transition-all shadow-sm">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 mb-1 tracking-tight">{item.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function About() {
  const values = [
    { title: "Compromisso", text: "Foco total na satisfação e segurança do cliente." },
    { title: "Transparência", text: "Orçamentos claros e serviços honestos." },
    { title: "Excelência", text: "Mão de obra qualificada e equipamentos de ponta." }
  ];

  return (
    <section id="sobre" className="py-24 bg-slate-50 border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-brand-blue font-bold text-sm tracking-widest uppercase mb-4 block">Sobre a Empresa</span>
            <h2 className="text-3xl md:text-5xl font-black mb-8 leading-tight text-slate-900">Especialistas em Goiânia e Região</h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              A DS Soluções Elétricas e Segurança nasceu com o objetivo de oferecer atendimento profissional, rápido e de qualidade. Atendemos residências, comércios, empresas e condomínios com total responsabilidade.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
              <div className="p-6 bg-white rounded-2xl border border-border-subtle shadow-sm">
                <h4 className="font-bold text-brand-blue mb-2 uppercase tracking-wider text-xs">Nossa Missão</h4>
                <p className="text-sm text-slate-500 italic">"Oferecer soluções com qualidade, garantindo proteção e satisfação aos clientes."</p>
              </div>
              <div className="p-6 bg-white rounded-2xl border border-border-subtle shadow-sm">
                <h4 className="font-bold text-brand-green mb-2 uppercase tracking-wider text-xs">Nossa Visão</h4>
                <p className="text-sm text-slate-500 italic">"Ser referência em Goiânia e região no segmento de elétrica e segurança eletrônica."</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6">
            {values.map((v, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-6 p-6 bg-white rounded-3xl border border-border-subtle shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="text-brand-green" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-800 mb-1">{v.title}</h4>
                  <p className="text-slate-500">{v.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Interactive Map */}
        <div className="mt-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-brand-blue/10 rounded-xl flex items-center justify-center text-brand-blue">
              <MapIcon size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 leading-tight">Área de Atuação</h3>
              <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">Goiânia e Região Metropolitana</p>
            </div>
          </div>
          
          <div className="h-[400px] w-full rounded-3xl border-4 border-white shadow-2xl relative z-0 overflow-hidden bg-slate-100 flex items-center justify-center">
            <Suspense fallback={
              <div className="flex flex-col items-center gap-4 text-slate-400">
                <Loader2 className="animate-spin" size={32} />
                <span className="text-xs font-bold uppercase tracking-widest">Carregando Mapa...</span>
              </div>
            }>
              <Map />
            </Suspense>
          </div>
          
          <div className="mt-8 flex flex-wrap gap-4 items-center justify-center">
            {['Goiânia', 'Aparecida', 'Senador Canedo', 'Trindade', 'Goianira', 'Hidrolândia'].map((city) => (
              <div key={city} className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-border-subtle shadow-sm text-xs font-bold text-slate-500 uppercase tracking-widest">
                <div className="w-2 h-2 bg-brand-green rounded-full"></div>
                {city}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Differentials() {
  const points = [
    "Atendimento Rápido",
    "Serviço de Alta Qualidade",
    "Experiência Prática",
    "Equipamentos Confiáveis",
    "Foco no Cliente",
    "Preço Justo"
  ];

  return (
    <section className="py-16 brand-gradient">
      <div className="max-w-7xl mx-auto px-6">
        <h3 className="text-center text-white font-bold text-sm tracking-[0.3em] uppercase mb-12">Por que escolher a DS Soluções?</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {points.map((p, i) => (
            <div key={i} className="flex flex-col items-center gap-4 text-center group">
              <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 group-hover:bg-white transition-colors">
                <Zap size={24} className="text-white group-hover:text-brand-blue transition-colors" />
              </div>
              <span className="text-xs font-bold text-white tracking-wide uppercase">{p}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="contato" className="py-24 bg-surface-light border-t border-border-subtle">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-black mb-8 text-slate-900 leading-tight">Segurança e Qualidade para Sua Casa e Empresa</h2>
            <p className="text-lg text-slate-500 mb-12 leading-relaxed">
              Fale agora com nosso departamento técnico. Atendimento imediato para orçamentos em Goiânia e região metropolitana.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 bg-white border border-border-subtle rounded-2xl shadow-sm">
                <div className="w-10 h-10 bg-brand-blue/5 rounded-lg flex items-center justify-center text-brand-blue mb-4">
                  <Phone size={20} />
                </div>
                <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">Telefone / WhatsApp</p>
                <p className="text-base font-bold text-slate-800">(62) 98583-4949</p>
              </div>
              <div className="p-6 bg-white border border-border-subtle rounded-2xl shadow-sm">
                <div className="w-10 h-10 bg-brand-blue/5 rounded-lg flex items-center justify-center text-brand-blue mb-4">
                  <Mail size={20} />
                </div>
                <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">E-mail Comercial</p>
                <p className="text-base font-bold text-slate-800">contato@dssolucoes.com.br</p>
              </div>
              <div className="col-span-1 sm:col-span-2 p-6 bg-white border border-border-subtle rounded-2xl shadow-sm">
                <div className="w-10 h-10 bg-brand-blue/5 rounded-lg flex items-center justify-center text-brand-blue mb-4">
                  <MapPin size={20} />
                </div>
                <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">Localização</p>
                <p className="text-base font-bold text-slate-800">Setor Urias Magalhães, Goiânia - GO, CEP: 74565-310</p>
              </div>
            </div>
            
            <div className="mt-12 flex items-center gap-4 text-sm font-bold text-slate-400 uppercase tracking-tighter">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200"></div>
                ))}
              </div>
              <span>+500 Clientes Satisfeitos em Goiânia</span>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 bg-white border border-border-subtle rounded-[2.5rem] shadow-2xl shadow-slate-200/50"
          >
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 text-brand-green">
                  <CheckCircle2 size={40} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">Mensagem Enviada!</h3>
                <p className="text-slate-500">Obrigado pelo contato. Retornaremos em breve!</p>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Nome Completo</label>
                    <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 px-5 outline-none focus:border-brand-blue focus:bg-white transition-all font-medium text-slate-800" placeholder="Seu nome" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">WhatsApp</label>
                    <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 px-5 outline-none focus:border-brand-blue focus:bg-white transition-all font-medium text-slate-800" placeholder="(62) 9..." />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">CEP</label>
                  <input 
                    required 
                    type="text" 
                    maxLength={9}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 px-5 outline-none focus:border-brand-blue focus:bg-white transition-all font-medium text-slate-800" 
                    placeholder="74000-000"
                    onChange={(e) => {
                      let val = e.target.value.replace(/\D/g, "");
                      if (val.length > 5) val = val.replace(/^(\d{5})(\d)/, "$1-$2");
                      e.target.value = val;
                    }}
                    onBlur={async (e) => {
                      const cep = e.target.value.replace(/\D/g, "");
                      if (cep.length === 8) {
                        try {
                          const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
                          const data = await res.json();
                          if (data.erro) {
                            alert("CEP não encontrado.");
                          } else {
                            console.log("Endereço encontrado:", data.logradouro, data.bairro, data.localidade);
                          }
                        } catch (err) {
                          console.error("Erro ao buscar CEP", err);
                        }
                      }
                    }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Serviço Desejado</label>
                  <select required className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 px-5 outline-none focus:border-brand-blue focus:bg-white transition-all font-medium text-slate-800 appearance-none">
                    <option value="">Selecione um serviço</option>
                    <option>Instalação Elétrica</option>
                    <option>Segurança Eletrônica / CFTV</option>
                    <option>Cerca Elétrica</option>
                    <option>Interfonia / Acesso</option>
                    <option>Automação de Portões</option>
                    <option>Manutenção Geral</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Mensagem</label>
                  <textarea required rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 px-5 outline-none focus:border-brand-blue focus:bg-white transition-all font-medium text-slate-800 resize-none" placeholder="Conte-nos sobre sua necessidade..."></textarea>
                </div>
                <button type="submit" className="w-full py-5 brand-gradient text-white rounded-xl font-extrabold shadow-xl shadow-brand-blue/20 hover:shadow-2xl hover:shadow-brand-blue/40 transition-all uppercase tracking-widest text-sm">
                  Solicitar Orçamento Grátis
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white px-6 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-6 grayscale brightness-200">
            <Zap size={20} className="text-white fill-white" />
            <span className="font-display font-black text-xl tracking-tight">DS SOLUÇÕES</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
            Referência técnica em instalações elétricas e segurança eletrônica para residências e indústrias desde 2015.
          </p>
        </div>
        
        <div className="flex flex-col">
          <span className="text-brand-green text-2xl font-black mb-1">+500</span>
          <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Clientes Atendidos</span>
        </div>
        
        <div className="flex flex-col border-l border-slate-800 pl-8">
          <span className="text-brand-green text-2xl font-black mb-1">24h</span>
          <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Suporte de Emergência</span>
        </div>
        
        <div className="flex flex-col border-l border-slate-800 pl-8">
          <span className="text-brand-green text-2xl font-black mb-1">NR10</span>
          <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Certificados & Seguros</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">
          © {new Date().getFullYear()} DS Soluções Elétricas e Segurança.
        </p>
        <div className="flex gap-8 text-slate-500">
          <a href="#" className="hover:text-blue-400 transition-colors text-[10px] font-black tracking-widest uppercase">Instagram</a>
          <a href="#" className="hover:text-blue-400 transition-colors text-[10px] font-black tracking-widest uppercase">Facebook</a>
          <a href="#" className="hover:text-blue-400 transition-colors text-[10px] font-black tracking-widest uppercase">WhatsApp</a>
        </div>
      </div>
    </footer>
  );
}
