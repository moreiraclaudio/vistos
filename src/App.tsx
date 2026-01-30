import { useState, useEffect } from "react";
import { 
  Flag, 
  MessageCircle, 
  Shield, 
  Users, 
  CheckCircle,
  Lock,
  Trash2,
  LogOut,
  Send
} from "lucide-react";

// Types
interface Lead {
  id: string;
  nome: string;
  email: string;
  pessoas: string;
  quando: string;
  objetivo: string;
  contatos: string;
  ds160: string;
  erros: string;
  duvida: string;
  data: string;
}

// Admin credentials
const ADMIN_EMAIL = "moreiravistos@gmail.com";
const ADMIN_PASSWORD = "o1234abcD";

// WhatsApp link
const WHATSAPP_LINK = "https://wa.me/5521983185294?text=Olá%20Claudio!%20Vi%20a%20página%20do%20grupo%20de%20vistos%20e%20gostaria%20de%20mais%20informações%20sobre%20o%20visto%20americano.";
const GROUP_LINK = "https://chat.whatsapp.com/Gh2QL9SuufqIkdmF3u1fwo";

export function App() {
  const [view, setView] = useState<"landing" | "admin-login" | "admin-panel">("landing");
  const [showSuccess, setShowSuccess] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  
  // Admin state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Form state
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    pessoas: "",
    quando: "",
    objetivo: "",
    contatos: "",
    ds160: "",
    erros: "",
    duvida: ""
  });

  // Load leads from localStorage
  useEffect(() => {
    const savedLeads = localStorage.getItem("visto-leads");
    if (savedLeads) {
      setLeads(JSON.parse(savedLeads));
    }
  }, []);

  // Save leads to localStorage
  useEffect(() => {
    localStorage.setItem("visto-leads", JSON.stringify(leads));
  }, [leads]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newLead: Lead = {
      id: Date.now().toString(),
      ...formData,
      data: new Date().toLocaleString("pt-BR")
    };
    
    setLeads(prev => [newLead, ...prev]);
    setShowSuccess(true);
    
    // Reset form
    setFormData({
      nome: "",
      email: "",
      pessoas: "",
      quando: "",
      objetivo: "",
      contatos: "",
      ds160: "",
      erros: "",
      duvida: ""
    });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginEmail === ADMIN_EMAIL && loginPassword === ADMIN_PASSWORD) {
      setView("admin-panel");
      setLoginError("");
    } else {
      setLoginError("Email ou senha incorretos!");
    }
  };

  const handleDeleteLead = (id: string) => {
    if (confirm("Tem certeza que deseja excluir este lead?")) {
      setLeads(prev => prev.filter(lead => lead.id !== id));
    }
  };

  const handleLogout = () => {
    setView("landing");
    setLoginEmail("");
    setLoginPassword("");
  };

  // Admin Panel Login View
  if (view === "admin-login") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-red-50/20 flex items-center justify-center p-4">
        {/* Brazilian Flag Watermark */}
        <div className="fixed bottom-4 right-4 opacity-10 pointer-events-none">
          <svg width="120" height="80" viewBox="0 0 600 400">
            <rect width="600" height="400" fill="#009739"/>
            <path d="M300 80 L520 200 L300 320 L80 200 Z" fill="#FEDD00"/>
            <circle cx="300" cy="200" r="80" fill="#012169"/>
          </svg>
        </div>

        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
                <Lock className="w-8 h-8 text-blue-600" />
              </div>
              <h1 className="text-2xl font-bold text-slate-800">Área Administrativa</h1>
              <p className="text-slate-500 mt-2">Painel de Leads - Visto Americano</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  placeholder="seu@email.com"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Senha</label>
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
              {loginError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                  {loginError}
                </div>
              )}
              <button
                type="submit"
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
              >
                Entrar
              </button>
            </form>

            <button
              onClick={() => setView("landing")}
              className="w-full mt-4 py-3 text-slate-600 hover:text-slate-800 font-medium transition-colors"
            >
              ← Voltar para página inicial
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Admin Panel View
  if (view === "admin-panel") {
    return (
      <div className="min-h-screen bg-slate-50">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-8 bg-blue-600 rounded-full"></div>
                  <div className="w-3 h-8 bg-red-500 rounded-full"></div>
                </div>
                <h1 className="text-xl font-bold text-slate-800">Painel de Leads</h1>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                  {leads.length} leads
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Sair
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {leads.length === 0 ? (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-slate-100 mb-4">
                <Users className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-700 mb-2">Nenhum lead ainda</h3>
              <p className="text-slate-500">Os leads capturados aparecerão aqui.</p>
            </div>
          ) : (
            <div className="grid gap-6">
              {leads.map((lead) => (
                <div key={lead.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-800">{lead.nome}</h3>
                        <p className="text-slate-500">{lead.email}</p>
                        <p className="text-sm text-slate-400 mt-1">Capturado em: {lead.data}</p>
                      </div>
                      <button
                        onClick={() => handleDeleteLead(lead.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div className="space-y-3">
                        <div className="p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium text-slate-700">1. Pessoas para viajar:</span>
                          <p className="text-slate-600 mt-1">{lead.pessoas}</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium text-slate-700">2. Quando:</span>
                          <p className="text-slate-600 mt-1">{lead.quando}</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium text-slate-700">3. Objetivo de migração:</span>
                          <p className="text-slate-600 mt-1">{lead.objetivo}</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium text-slate-700">4. Contatos nos EUA:</span>
                          <p className="text-slate-600 mt-1">{lead.contatos}</p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium text-slate-700">5. Iniciou DS-160:</span>
                          <p className="text-slate-600 mt-1">{lead.ds160}</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium text-slate-700">Conhece erros/armadilhas:</span>
                          <p className="text-slate-600 mt-1">{lead.erros}</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium text-slate-700">6. Maior dúvida:</span>
                          <p className="text-slate-600 mt-1">{lead.duvida}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    );
  }

  // Landing Page View
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/40 to-red-50/30">
      {/* Brazilian Flag Watermark */}
      <div className="fixed bottom-4 right-4 opacity-[0.08] pointer-events-none z-0">
        <svg width="150" height="100" viewBox="0 0 600 400">
          <rect width="600" height="400" fill="#009739"/>
          <path d="M300 80 L520 200 L300 320 L80 200 Z" fill="#FEDD00"/>
          <circle cx="300" cy="200" r="80" fill="#012169"/>
        </svg>
      </div>

      {/* Admin Access Link */}
      <button
        onClick={() => setView("admin-login")}
        className="fixed top-4 right-4 z-50 p-2 text-slate-400 hover:text-slate-600 transition-colors"
        title="Acesso Administrativo"
      >
        <Lock className="w-5 h-5" />
      </button>

      {/* Hero Section */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-white/50 to-red-500/10"></div>
        
        {/* American Flag Colors Bar */}
        <div className="absolute top-0 left-0 right-0 h-2 flex">
          <div className="flex-1 bg-blue-600"></div>
          <div className="flex-1 bg-white"></div>
          <div className="flex-1 bg-red-500"></div>
          <div className="flex-1 bg-blue-600"></div>
          <div className="flex-1 bg-white"></div>
          <div className="flex-1 bg-red-500"></div>
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              <span>Especialista com 10 Anos de Experiência</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
              Conquiste seu Visto Americano em 2026
            </h1>
            
            <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
              Grupo exclusivo de WhatsApp para brasileiros que querem tirar dúvidas sobre vistos de turismo, estudante e trabalho.
              <span className="text-blue-600 font-semibold"> 100% Gratuito</span> e direto com especialista!
            </p>

            {/* WhatsApp CTA Button */}
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-bold text-lg rounded-full shadow-lg shadow-green-500/30 transition-all hover:scale-105"
            >
              <MessageCircle className="w-6 h-6" />
              Falar Direto com Claudio no WhatsApp
            </a>

            <p className="mt-4 text-slate-500">
              ou preencha o formulário abaixo para entrar no grupo
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Features */}
        <div className="grid sm:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600 mb-4">
              <Flag className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-slate-800 mb-2">Todos os Tipos</h3>
            <p className="text-sm text-slate-600">Turismo, Estudante e Trabalho</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-green-600 mb-4">
              <MessageCircle className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-slate-800 mb-2">Grupo no WhatsApp</h3>
            <p className="text-sm text-slate-600">Dúvidas respondidas em tempo real</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-100 text-red-600 mb-4">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-slate-800 mb-2">Especialista</h3>
            <p className="text-sm text-slate-600">10 anos de experiência em vistos</p>
          </div>
        </div>

        {/* Form Section */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          {/* Form Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <Send className="w-6 h-6" />
              Solicite Acesso ao Grupo Exclusivo
            </h2>
            <p className="text-blue-100 mt-2">
              Preencha o formulário abaixo e receba o link do grupo no seu email
            </p>
          </div>

          {/* Success Message */}
          {showSuccess ? (
            <div className="p-12 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">
                Inscrição Recebida com Sucesso!
              </h3>
              <p className="text-slate-600 mb-6 max-w-lg mx-auto">
                Obrigado pelo seu interesse! Você receberá o link do grupo no seu email em breve. 
                Enquanto isso, você pode falar diretamente com o Claudio pelo WhatsApp.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={GROUP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  Entrar no Grupo Agora
                </a>
                <button
                  onClick={() => setShowSuccess(false)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg transition-colors"
                >
                  Preencher Novamente
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              {/* Contact Info */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    name="nome"
                    value={formData.nome}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    placeholder="Seu nome completo"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    placeholder="seu@email.com"
                    required
                  />
                </div>
              </div>

              {/* Question 1 */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-start gap-3 mb-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                    1
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-slate-800 mb-2">
                      Quantas pessoas vão viajar? *
                    </label>
                    <input
                      type="text"
                      name="pessoas"
                      value={formData.pessoas}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
                      placeholder="Ex: Só eu, eu e minha família (4 pessoas), etc."
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Question 2 */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-start gap-3 mb-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                    2
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-slate-800 mb-2">
                      Para quando em 2026/2027? *
                    </label>
                    <input
                      type="text"
                      name="quando"
                      value={formData.quando}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
                      placeholder="Ex: Janeiro 2026, meio do ano, etc."
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Question 3 */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-start gap-3 mb-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                    3
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-slate-800 mb-2">
                      Por que quer ir para os EUA? Qual seu objetivo real? *
                    </label>
                    <textarea
                      name="objetivo"
                      value={formData.objetivo}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white resize-none"
                      placeholder="Descreva seu objetivo: turismo, estudo, trabalho, imigração..."
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Question 4 */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-start gap-3 mb-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                    4
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-slate-800 mb-2">
                      Já tem contatos nos EUA? *
                    </label>
                    <input
                      type="text"
                      name="contatos"
                      value={formData.contatos}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
                      placeholder="Família, amigos, empresa, universidade..."
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Question 5 */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-start gap-3 mb-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                    5
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-slate-800 mb-2">
                      Já iniciou a DS-160? Já sabe sobre os erros e armadilhas no formulário ou na Reunião Consular? *
                    </label>
                    <textarea
                      name="ds160"
                      value={formData.ds160}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white resize-none"
                      placeholder="Conte-nos onde você está no processo..."
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Question 6 */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-start gap-3 mb-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                    6
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-slate-800 mb-2">
                      Qual seria a sua maior dúvida? *
                    </label>
                    <select
                      name="duvida"
                      value={formData.duvida}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
                      required
                    >
                      <option value="">Selecione sua maior dúvida...</option>
                      <option value="Documentos necessários">Documentos necessários</option>
                      <option value="Comprovação financeira">Comprovação financeira</option>
                      <option value="Situação familiar">Situação familiar</option>
                      <option value="Objetivo de viagem">Objetivo de viagem</option>
                      <option value="Perguntas difíceis na entrevista">Perguntas difíceis na entrevista consular</option>
                      <option value="DS-160 - formulário">Preenchimento da DS-160</option>
                      <option value="Outra">Outra dúvida</option>
                    </select>
                    <p className="text-sm text-slate-500 mt-2">
                      Documentos, financeiro, familiares, objetivo de viagem, perguntas mais difíceis na reunião?
                    </p>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold text-lg rounded-xl shadow-lg shadow-blue-600/30 transition-all hover:scale-[1.02]"
                >
                  QUERO ENTRAR NO GRUPO GRÁTIS DO WHATSAPP
                </button>
                <p className="text-center text-sm text-slate-500 mt-4">
                  Ao enviar, você também receberá o link direto do grupo no seu email
                </p>
              </div>
            </form>
          )}
        </div>

        {/* Expert Section */}
        <div className="mt-12 bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-8 text-center text-white">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 mb-6">
            <Shield className="w-10 h-10 text-blue-400" />
          </div>
          <h2 className="text-2xl font-bold mb-4">Especialista Claudio Moreira</h2>
          <p className="text-slate-300 max-w-2xl mx-auto mb-6">
            Com mais de 10 anos de experiência em assessoria de vistos americanos, já ajudei centenas de 
            brasileiros a realizarem o sonho de viajar para os Estados Unidos. No grupo, você terá acesso 
            direto a todas as minhas dicas e poderá tirar suas dúvidas em tempo real.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              (21) 98318-5294
            </a>
            <a
              href="mailto:moreiravistos@gmail.com"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg transition-colors"
            >
              moreiravistos@gmail.com
            </a>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 text-center">
          <p className="text-slate-500 mb-4">Atendimento para todo o Brasil</p>
          <div className="flex items-center justify-center gap-2">
            <div className="flex gap-1">
              <div className="w-8 h-8 rounded-full bg-blue-600"></div>
              <div className="w-8 h-8 rounded-full bg-white border-2 border-slate-200"></div>
              <div className="w-8 h-8 rounded-full bg-red-500"></div>
            </div>
            <span className="text-slate-400 mx-2">•</span>
            <span className="text-slate-600 font-medium">100% Gratuito</span>
            <span className="text-slate-400 mx-2">•</span>
            <span className="text-slate-600 font-medium">Suporte Direto</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">
            © 2025 Claudio Moreira - Assessoria de Vistos Americanos. Todos os direitos reservados.
          </p>
          <p className="text-sm mt-2">
            Grupo exclusivo para tirar dúvidas. Não garantimos aprovação do visto, 
            mas garantimos a melhor orientação possível.
          </p>
        </div>
      </footer>

      {/* Fixed WhatsApp Button */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 px-6 py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-full shadow-xl shadow-green-500/40 transition-all hover:scale-110"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="hidden sm:inline">Falar no WhatsApp</span>
      </a>
    </div>
  );
}
