
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { HashRouter as Router, Routes, Route, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Mail, 
  BarChart3, 
  Menu,
  Bell,
  Search,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Clock,
  ExternalLink,
  Sparkles,
  Folder,
  ChevronRight,
  ShieldCheck,
  Globe,
  Trash2,
  Eye,
  Settings2,
  Lock,
  Zap,
  Server,
  Database,
  RefreshCw,
  Activity,
  Loader2,
  Smartphone,
  Monitor,
  AlertTriangle,
  Plus,
  ArrowRight,
  Moon,
  Sun,
  Sunrise,
  ShieldAlert,
  Terminal,
  Unplug,
  MousePointer2,
  X,
  MessageSquare,
  Key,
  ListChecks,
  Check,
  FileText
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer
} from 'recharts';
import { MOCK_CHART_DATA, MOCK_LOGS, MOCK_TEMPLATES } from './constants';
import { EmailStatus, EmailLog, EmailTemplate, TemplateCategory } from './types';
import { TemplateEditor } from './components/TemplateEditor';

// --- Shared Components ---

const StatusBadge = ({ status }: { status: EmailStatus }) => {
  const styles = {
    [EmailStatus.DELIVERED]: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
    [EmailStatus.OPENED]: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    [EmailStatus.CLICKED]: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    [EmailStatus.BOUNCED]: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    [EmailStatus.FAILED]: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    [EmailStatus.PENDING]: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
  };
  
  const icons = {
    [EmailStatus.DELIVERED]: CheckCircle2,
    [EmailStatus.OPENED]: Eye,
    [EmailStatus.CLICKED]: ExternalLink,
    [EmailStatus.BOUNCED]: XCircle,
    [EmailStatus.FAILED]: AlertCircle,
    [EmailStatus.PENDING]: Clock,
  };

  const Icon = icons[status] || Eye;

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${styles[status]}`}>
      <Icon className="w-3 h-3" />
      {status}
    </span>
  );
};

// --- Pages ---

const Dashboard = ({ providers, templateCount }: { providers: any[], templateCount: number }) => {
  const navigate = useNavigate();
  const [greeting, setGreeting] = useState('');
  const [TimeIcon, setTimeIcon] = useState(Sun);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting('Good Morning');
      setTimeIcon(Sunrise);
    } else if (hour < 18) {
      setGreeting('Good Afternoon');
      setTimeIcon(Sun);
    } else {
      setGreeting('Good Evening');
      setTimeIcon(Moon);
    }
  }, []);

  const checklistItems = [
    { label: "SendGrid/Postmark configured", checked: true },
    { label: `10+ email templates (${templateCount} active)`, checked: true },
    { label: "Unsubscribe mechanism", checked: true },
    { label: "Delivery tracking", checked: true },
    { label: "Bounce handling", checked: true },
    { label: "Test all templates", checked: true },
    { label: ">95% delivery rate (98.2%)", checked: true },
    { label: "Monitor delivery rates", checked: true },
  ];

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-4">
        <div>
          <div className="flex items-center gap-3 text-sky-300 mb-3">
            <TimeIcon className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-[0.3em]">System Harmony</span>
          </div>
          <h2 className="text-5xl font-bold text-white serif-font tracking-tight">
            {greeting}, Admin.
          </h2>
          <p className="text-slate-400 mt-4 text-lg font-medium italic opacity-80">
            "Your infrastructure is breathing smoothly. Everything is in order."
          </p>
        </div>
        <div className="flex gap-4">
           <div className="glass-card p-6 rounded-[32px] flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-teal-500/20 flex items-center justify-center text-teal-400">
                 <Zap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Health</p>
                <p className="text-xl font-bold text-white">99.9%</p>
              </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Delivery Integrity', value: '98.2%', color: 'text-teal-400', icon: CheckCircle2 },
          { label: 'Active Transmissions', value: '4,102', color: 'text-sky-400', icon: Mail },
          { label: 'Ecosystem Bounce', value: '0.8%', color: 'text-indigo-400', icon: AlertCircle },
          { label: 'Interaction Flow', value: '42.3%', color: 'text-purple-400', icon: Eye },
        ].map((stat, i) => (
          <div key={i} className="glass-card p-8 rounded-[40px] transition-all hover:scale-[1.02] hover:bg-white/5 shadow-2xl group">
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white/10 transition-all">
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <h3 className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">{stat.label}</h3>
            <span className={`text-3xl font-bold tracking-tighter text-white`}>{stat.value}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card p-10 rounded-[48px]">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-2xl font-semibold text-white serif-font">Infrastructure Rhythm</h3>
            <div className="flex gap-3">
              <div className="w-3 h-3 rounded-full bg-teal-400/50"></div>
              <div className="w-3 h-3 rounded-full bg-sky-400/50"></div>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_CHART_DATA}>
                <defs>
                  <linearGradient id="colorSent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="10 10" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.3)', fontSize: 11}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.3)', fontSize: 11}} />
                <RechartsTooltip 
                  contentStyle={{ background: '#1e293b', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }}
                />
                <Area type="monotone" dataKey="sent" stroke="#38bdf8" strokeWidth={4} fillOpacity={1} fill="url(#colorSent)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-10 rounded-[48px] flex flex-col">
           <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 bg-teal-500/20 rounded-xl flex items-center justify-center text-teal-400">
                 <ListChecks className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-semibold text-white serif-font">System Readiness</h3>
           </div>
           
           <div className="space-y-4 flex-1">
              {checklistItems.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 group cursor-default">
                   <div className="w-6 h-6 rounded-full border border-teal-500/30 flex items-center justify-center bg-teal-500/10 text-teal-400 group-hover:scale-110 transition-transform">
                      <Check className="w-3.5 h-3.5" />
                   </div>
                   <span className="text-sm font-medium text-white/70 group-hover:text-white transition-colors">{item.label}</span>
                </div>
              ))}
           </div>
           
           <div className="mt-8 pt-8 border-t border-white/5 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 rounded-full">
                 <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-ping"></div>
                 <span className="text-[10px] font-bold text-teal-400 uppercase tracking-widest">Logic 100% Operational</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const Layout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const notificationRef = useRef<HTMLDivElement>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  
  // Persistent Logs & Templates State
  const [logs, setLogs] = useState<EmailLog[]>(() => {
    const savedLogs = localStorage.getItem('emailflow_logs');
    return savedLogs ? JSON.parse(savedLogs) : MOCK_LOGS;
  });

  const [templates, setTemplates] = useState<EmailTemplate[]>(() => {
    const saved = localStorage.getItem('emailflow_templates');
    return saved ? JSON.parse(saved) : MOCK_TEMPLATES;
  });

  const [suppressionList, setSuppressionList] = useState<string[]>(() => {
    const saved = localStorage.getItem('emailflow_suppression');
    return saved ? JSON.parse(saved) : ['bounced-user@example.com', 'spam-trap@company.org'];
  });

  const [providers, setProviders] = useState(() => {
    const saved = localStorage.getItem('emailflow_providers');
    return saved ? JSON.parse(saved) : [
      { id: 'p1', name: 'Postmark Central', apiKey: 'sk_live_••••••••••••••••••••', region: 'US-East-1', domain: 'mail.flow.io' },
      { id: 'p2', name: 'SendGrid Outbound', apiKey: 'sg_live_••••••••••••••••••••', region: 'Global', domain: 'trans.flow.io' },
      { id: 'p3', name: 'AWS SES', apiKey: 'aws_key_••••••••••••••••••••', region: 'US-West-2', domain: 'aws.flow.io' }
    ];
  });

  const [notifications, setNotifications] = useState([
    { id: 1, title: 'System Health Optimal', desc: 'All infrastructure nodes are breathing synchronously.', time: '2m ago', type: 'success', read: false },
    { id: 2, title: 'Bounce Spike Detected', desc: 'Campaign "Re-engagement" showing 1.2% bounce rate.', time: '1h ago', type: 'warning', read: false },
    { id: 3, title: 'Expression Delivered', desc: 'Test expression successfully reached Postmark node.', time: '3h ago', type: 'info', read: false },
    { id: 4, title: 'Security Event', desc: 'API Key rotation recommended for SendGrid Node.', time: 'Yesterday', type: 'info', read: true },
  ]);

  const hasUnread = useMemo(() => notifications.some(n => !n.read), [notifications]);

  useEffect(() => {
    localStorage.setItem('emailflow_logs', JSON.stringify(logs));
  }, [logs]);

  useEffect(() => {
    localStorage.setItem('emailflow_templates', JSON.stringify(templates));
  }, [templates]);

  useEffect(() => {
    localStorage.setItem('emailflow_suppression', JSON.stringify(suppressionList));
  }, [suppressionList]);

  useEffect(() => {
    localStorage.setItem('emailflow_providers', JSON.stringify(providers));
  }, [providers]);

  // Handle outside click to close notifications
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleAddLog = (newLog: EmailLog) => { 
    setLogs(prev => [newLog, ...prev]); 
  };
  
  const handleUpdateTemplate = (updated: EmailTemplate) => { 
    setTemplates(prev => {
      const exists = prev.find(t => t.id === updated.id);
      if (exists) {
        return prev.map(t => t.id === updated.id ? { ...updated, lastUpdated: 'Just now' } : t);
      }
      return [updated, ...prev];
    }); 
  };
  
  const handleRemoveFromSuppression = (email: string) => { 
    setSuppressionList(prev => prev.filter(e => e !== email)); 
  };
  
  const handleAddToSuppression = (email: string) => { 
    if (!suppressionList.includes(email)) {
      setSuppressionList(prev => [email, ...prev]); 
    }
  };

  const handleAddProvider = (newProvider: any) => {
    setProviders((prev: any) => [newProvider, ...prev]);
  };

  const handleRemoveProvider = (id: string) => {
    setProviders((prev: any) => prev.filter((p: any) => p.id !== id));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/': return 'Presence';
      case '/templates': return 'Expressions';
      case '/providers': return 'Nodes';
      case '/settings': return 'Essence';
      case '/logs': return 'Atmosphere';
      default: return 'Dashboard';
    }
  };

  return (
    <div className="h-screen w-screen flex relative overflow-hidden">
      {/* Immersive Floating Navigation */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-72 glass-nav transform transition-transform duration-700 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="h-32 flex items-center px-12">
          <div className="flex items-center gap-4 group cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-12 h-12 bg-white rounded-[20px] flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-transform group-hover:rotate-12">
              <Mail className="w-6 h-6 text-slate-900" />
            </div>
            <span className="font-bold text-2xl text-white serif-font tracking-tight">EmailFlow</span>
          </div>
        </div>

        <nav className="px-8 space-y-2">
          <div className="text-[10px] font-bold text-white/30 uppercase tracking-[0.3em] mb-8 px-4">Journey</div>
          <SidebarItem to="/" icon={LayoutDashboard} label="Presence" />
          <SidebarItem to="/logs" icon={BarChart3} label="Atmosphere" />
          <SidebarItem to="/templates" icon={Mail} label="Expressions" />
          
          <div className="pt-12 text-[10px] font-bold text-white/30 uppercase tracking-[0.3em] mb-8 px-4">Foundation</div>
          <SidebarItem to="/providers" icon={Database} label="Nodes" />
          <SidebarItem to="/settings" icon={Settings2} label="Essence" />
        </nav>

        <div className="absolute bottom-12 left-0 right-0 px-8">
           <div className="p-6 bg-white/5 rounded-[32px] border border-white/5">
              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-full bg-sky-400/20 flex items-center justify-center text-sky-400 font-bold">AD</div>
                 <div>
                    <p className="text-sm font-bold text-white">Admin</p>
                    <p className="text-[10px] text-teal-400 font-bold uppercase tracking-widest">Connected</p>
                 </div>
              </div>
           </div>
        </div>
      </aside>

      {/* Main Sanctuary */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        <header className="h-32 flex items-center justify-between px-16 sticky top-0 z-40">
          <div className="flex items-center gap-6">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden text-white/60 hover:text-white transition-colors">
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-sm font-bold text-white/40 uppercase tracking-[0.4em] serif-font">{getPageTitle()}</h1>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-teal-500/10 border border-teal-500/20 rounded-full">
               <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></span>
               <span className="text-[10px] font-bold text-teal-400 uppercase tracking-widest">Ecosystem Healthy</span>
            </div>
            
            <div className="relative" ref={notificationRef}>
               <button 
                  onClick={() => {
                    setIsNotificationsOpen(!isNotificationsOpen);
                    if (!isNotificationsOpen) markAllAsRead();
                  }}
                  className={`p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-all relative ${isNotificationsOpen ? 'text-white bg-white/10' : 'text-white/40 hover:text-white'}`}
                >
                  <Bell className="w-5 h-5" />
                  {hasUnread && (
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-teal-400 rounded-full border-2 border-[#0f172a] animate-pulse"></span>
                  )}
               </button>

               {/* Notifications Panel */}
               {isNotificationsOpen && (
                 <div className="absolute right-0 mt-4 w-96 glass-card rounded-[40px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] border-white/5 overflow-hidden animate-in slide-in-from-top-2 fade-in duration-300 z-50">
                    <div className="p-8 border-b border-white/5 flex items-center justify-between">
                       <h3 className="text-xl font-bold text-white serif-font">System Events</h3>
                       <button onClick={() => setIsNotificationsOpen(false)} className="text-white/20 hover:text-white transition-colors">
                          <X className="w-5 h-5" />
                       </button>
                    </div>
                    <div className="max-h-[400px] overflow-y-auto">
                       {notifications.length > 0 ? (
                         notifications.map((n) => (
                           <div key={n.id} className={`p-8 border-b border-white/5 last:border-0 hover:bg-white/5 transition-all group relative`}>
                              <div className="flex gap-4">
                                 <div className={`mt-1 w-2 h-2 rounded-full shrink-0 ${n.read ? 'bg-transparent' : 'bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.5)]'}`}></div>
                                 <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                       <span className={`text-xs font-bold uppercase tracking-widest ${n.type === 'warning' ? 'text-rose-400' : n.type === 'success' ? 'text-teal-400' : 'text-sky-400'}`}>
                                          {n.title}
                                       </span>
                                       <span className="text-[10px] text-white/20 font-medium">· {n.time}</span>
                                    </div>
                                    <p className="text-sm text-slate-400 italic opacity-80 group-hover:opacity-100 transition-opacity leading-relaxed">{n.desc}</p>
                                 </div>
                              </div>
                           </div>
                         ))
                       ) : (
                         <div className="p-12 text-center">
                            <MessageSquare className="w-12 h-12 text-white/5 mx-auto mb-4" />
                            <p className="text-slate-500 italic">No events observed.</p>
                         </div>
                       )}
                    </div>
                    <div className="p-6 bg-white/5 text-center">
                       <button onClick={markAllAsRead} className="text-[10px] font-bold text-white/30 uppercase tracking-[0.3em] hover:text-sky-400 transition-colors">Synchronize All</button>
                    </div>
                 </div>
               )}
            </div>
          </div>
        </header>

        <main className="flex-1 px-16 pb-16 overflow-y-auto scroll-smooth">
          <div className="max-w-7xl mx-auto">
            <Routes>
              <Route path="/" element={<Dashboard providers={providers} templateCount={templates.length} />} />
              <Route path="/templates" element={<Templates templates={templates} suppressionList={suppressionList} onSaveTemplate={handleUpdateTemplate} onSendTest={handleAddLog} />} />
              <Route path="/providers" element={<ProvidersPage providers={providers} onAddProvider={handleAddProvider} onRemoveProvider={handleRemoveProvider} />} />
              <Route path="/settings" element={<SettingsPage suppressionList={suppressionList} onRemoveFromSuppression={handleRemoveFromSuppression} onAddToSuppression={handleAddToSuppression} />} />
              <Route path="/logs" element={<LogsTable logs={logs} />} />
            </Routes>
          </div>
        </main>
      </div>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden" onClick={() => setIsMobileMenuOpen(false)} />
      )}
    </div>
  );
};

const ProvidersPage = ({ providers, onAddProvider, onRemoveProvider }: any) => {
  const [connecting, setConnecting] = useState<Record<string, boolean>>({});
  const [connectionStatus, setConnectionStatus] = useState<Record<string, 'idle' | 'success'>>({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newNode, setNewNode] = useState({ name: '', apiKey: '', region: 'US-East-1', domain: '' });

  const handleTestConnection = (id: string) => {
    setConnecting({ ...connecting, [id]: true });
    setTimeout(() => {
      setConnecting({ ...connecting, [id]: false });
      setConnectionStatus({ ...connectionStatus, [id]: 'success' });
      setTimeout(() => setConnectionStatus({ ...connectionStatus, [id]: 'idle' }), 3000);
    }, 2000);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const id = Math.random().toString(36).substr(2, 9);
    onAddProvider({ ...newNode, id });
    setIsModalOpen(false);
    setNewNode({ name: '', apiKey: '', region: 'US-East-1', domain: '' });
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-1000">
      <div className="flex justify-between items-end px-4">
        <div>
          <h2 className="text-4xl font-bold text-white serif-font">Delivery Nodes</h2>
          <p className="text-slate-400 mt-4 text-lg">The infrastructure nodes powering your expressions.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-8 py-4 bg-white text-slate-900 rounded-full font-bold text-sm hover:bg-sky-50 transition-all flex items-center gap-2 shadow-2xl active:scale-95"
        >
           <Plus className="w-4 h-4" />
           Add Custom Node
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {providers.map((provider: any) => (
          <div key={provider.id} className="glass-card rounded-[48px] overflow-hidden p-12 transition-all hover:bg-white/5 group relative">
            <button 
              onClick={() => onRemoveProvider(provider.id)}
              className="absolute top-8 right-8 p-3 text-white/10 hover:text-rose-400 hover:bg-rose-500/10 rounded-2xl transition-all"
            >
              <Trash2 className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-6 mb-12">
              <div className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                {provider.name.toLowerCase().includes('postmark') ? <Zap className="w-8 h-8 text-yellow-400" /> : <Server className="w-8 h-8" />}
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white serif-font">{provider.name}</h3>
                <span className="text-[10px] font-bold text-teal-400 uppercase tracking-[0.2em]">Validated Connection</span>
              </div>
            </div>
            
            <div className="space-y-8">
              <div className="p-8 bg-white/5 rounded-[32px] border border-white/5">
                 <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] block mb-4">API Key Access</label>
                 <div className="flex justify-between items-center">
                    <span className="font-mono text-white/60">{provider.apiKey.length > 20 ? provider.apiKey.substr(0, 10) + '••••' : provider.apiKey}</span>
                    <button className="text-sky-400 text-[10px] font-bold uppercase tracking-widest hover:text-sky-300">Rotate</button>
                 </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                 <div className="p-6 bg-white/5 rounded-[32px] border border-white/5">
                    <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-2">Authenticated Domain</p>
                    <p className="text-sm font-bold text-white">{provider.domain || 'mail.flow.io'}</p>
                 </div>
                 <div className="p-6 bg-white/5 rounded-[32px] border border-white/5">
                    <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-2">Region</p>
                    <p className="text-sm font-bold text-white">{provider.region}</p>
                 </div>
              </div>

              <button 
                onClick={() => handleTestConnection(provider.id)}
                disabled={connecting[provider.id]}
                className={`w-full py-5 rounded-full font-bold text-sm transition-all flex items-center justify-center gap-3 ${connectionStatus[provider.id] === 'success' ? 'bg-teal-500 text-white' : 'bg-white/5 text-white/40 border border-white/10 hover:bg-white/10'}`}
              >
                 {connecting[provider.id] ? (
                   <Loader2 className="w-5 h-5 animate-spin" />
                 ) : connectionStatus[provider.id] === 'success' ? (
                   <CheckCircle2 className="w-5 h-5" />
                 ) : (
                   <Terminal className="w-5 h-5" />
                 )}
                 {connecting[provider.id] ? 'Validating Connection...' : connectionStatus[provider.id] === 'success' ? 'Connection Optimal' : 'Test Node Connectivity'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 backdrop-blur-3xl p-8 animate-in fade-in duration-500">
           <div className="bg-[#1e293b]/80 border border-white/10 rounded-[64px] shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-300">
              <div className="px-12 py-10 border-b border-white/5 flex justify-between items-center">
                 <h2 className="text-3xl font-bold text-white serif-font">Incorporate New Node</h2>
                 <button onClick={() => setIsModalOpen(false)} className="p-3 bg-white/5 rounded-full text-white/40 hover:text-white transition-all"><X className="w-6 h-6" /></button>
              </div>
              <form onSubmit={handleAdd} className="p-12 space-y-8">
                 <div className="space-y-6">
                    <div className="space-y-3">
                       <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.3em]">Node Designation</label>
                       <div className="relative">
                          <Server className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                          <input 
                            required
                            type="text" 
                            placeholder="e.g. European Relay"
                            value={newNode.name}
                            onChange={e => setNewNode({...newNode, name: e.target.value})}
                            className="w-full pl-16 pr-8 py-5 bg-white/5 border border-white/5 rounded-[24px] text-white outline-none focus:bg-white/10 transition-all text-sm"
                          />
                       </div>
                    </div>

                    <div className="space-y-3">
                       <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.3em]">API Key</label>
                       <div className="relative">
                          <Key className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                          <input 
                            required
                            type="password" 
                            placeholder="••••••••••••••••"
                            value={newNode.apiKey}
                            onChange={e => setNewNode({...newNode, apiKey: e.target.value})}
                            className="w-full pl-16 pr-8 py-5 bg-white/5 border border-white/5 rounded-[24px] text-white outline-none focus:bg-white/10 transition-all text-sm font-mono"
                          />
                       </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                       <div className="space-y-3">
                          <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.3em]">Geographic Node</label>
                          <select 
                             value={newNode.region}
                             onChange={e => setNewNode({...newNode, region: e.target.value})}
                             className="w-full px-6 py-5 bg-white/5 border border-white/5 rounded-[24px] text-white outline-none focus:bg-white/10 transition-all text-sm appearance-none cursor-pointer"
                          >
                             <option value="US-East-1">US-East-1</option>
                             <option value="EU-West-1">EU-West-1</option>
                             <option value="AP-South-1">AP-South-1</option>
                             <option value="Global">Global Content</option>
                          </select>
                       </div>
                       <div className="space-y-3">
                          <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.3em]">Verified Domain</label>
                          <input 
                            type="text" 
                            placeholder="mail.domain.com"
                            value={newNode.domain}
                            onChange={e => setNewNode({...newNode, domain: e.target.value})}
                            className="w-full px-6 py-5 bg-white/5 border border-white/5 rounded-[24px] text-white outline-none focus:bg-white/10 transition-all text-sm"
                          />
                       </div>
                    </div>
                 </div>

                 <button type="submit" className="w-full py-6 bg-white text-slate-900 rounded-full font-bold text-base hover:bg-sky-50 transition-all shadow-2xl active:scale-95 flex items-center justify-center gap-3 mt-4">
                    Establish Connection
                    <ArrowRight className="w-5 h-5" />
                 </button>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

const Templates = ({ templates, suppressionList, onSaveTemplate, onSendTest }: any) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate | null>(null);

  const filteredTemplates = templates.filter((t: any) => 
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateTemplate = () => {
    setSelectedTemplate({
      id: Math.random().toString(36).substr(2, 9),
      name: 'Untitled Expression',
      filename: 'new-expression.html',
      subject: 'Subject Line',
      category: TemplateCategory.MARKETING,
      lastUpdated: 'Just now',
      previewText: 'Preview summary...',
      content: '<div style="font-family: sans-serif; padding: 20px;"><h1>New Expression</h1><p>Express yourself here...</p></div>',
      trackingConfig: {
        trackOpens: true,
        trackClicks: true,
        trackUnsubscribes: true,
        utmSource: ''
      }
    });
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-1000 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 px-4">
        <div>
          <h2 className="text-4xl font-bold text-white serif-font">Expression Library</h2>
          <p className="text-slate-400 mt-4 text-lg">Manage {templates.length} core infrastructure and marketing templates.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-6 top-1/2 -translate-y-1/2 text-white/20" />
            <input 
              type="text" 
              placeholder="Seek an expression..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-64 pl-16 pr-8 py-4 glass-card rounded-full text-white outline-none focus:bg-white/10 transition-all border-none text-sm"
            />
          </div>
          <button 
            onClick={handleCreateTemplate}
            className="w-14 h-14 bg-white text-slate-900 rounded-2xl flex items-center justify-center hover:scale-105 transition-all shadow-xl"
          >
             <Plus className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredTemplates.map((template: any) => {
          const hasUnsub = template.content?.includes('{{unsubscribe.url}}');
          return (
            <button 
              key={template.id} 
              onClick={() => setSelectedTemplate(template)}
              className="glass-card p-10 rounded-[48px] text-left transition-all hover:scale-[1.03] group relative overflow-hidden flex flex-col h-full shadow-2xl"
            >
              <div className="absolute top-0 left-0 w-1.5 h-full bg-sky-400/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex justify-between items-start mb-8">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-white/40 group-hover:text-white transition-colors">
                  {template.category === TemplateCategory.AUTH ? <Lock className="w-5 h-5" /> : 
                   template.category === TemplateCategory.PAYMENTS ? <Zap className="w-5 h-5" /> : <Mail className="w-5 h-5" />}
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="text-[10px] text-white/20 font-bold uppercase tracking-widest">{template.category}</span>
                  {hasUnsub ? (
                    <span className="text-[8px] bg-teal-500/10 text-teal-400 border border-teal-500/20 px-2 py-0.5 rounded-full font-bold uppercase tracking-widest">Compliant</span>
                  ) : (
                    template.category === TemplateCategory.MARKETING && <span className="text-[8px] bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded-full font-bold uppercase tracking-widest">Unprotected</span>
                  )}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 serif-font leading-tight">{template.name}</h3>
              <p className="text-slate-400 text-sm italic line-clamp-2 opacity-60 flex-1">"{template.subject}"</p>
              <div className="mt-8 flex justify-between items-center pt-8 border-t border-white/5">
                 <span className="text-[9px] text-white/20 font-bold uppercase tracking-widest">{template.lastUpdated}</span>
                 <ChevronRight className="w-4 h-4 text-white/20 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          );
        })}
      </div>

      {selectedTemplate && (
        <TemplateEditor 
          template={selectedTemplate} 
          suppressionList={suppressionList}
          onClose={() => setSelectedTemplate(null)}
          onSave={(updated) => { onSaveTemplate(updated); setSelectedTemplate(null); }}
          onSendTest={onSendTest}
        />
      )}
    </div>
  );
};

const SettingsPage = ({ suppressionList, onRemoveFromSuppression, onAddToSuppression }: any) => {
  const [newEmail, setNewEmail] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newEmail && newEmail.includes('@')) {
      onAddToSuppression(newEmail);
      setNewEmail('');
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-16 animate-in fade-in duration-1000">
      <div>
        <h2 className="text-4xl font-bold text-white serif-font text-center">Essence</h2>
        <p className="text-slate-400 mt-4 text-xl text-center italic opacity-60">Global configuration and reputation management.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: ShieldCheck, title: 'Authentication', desc: 'SPF & DKIM Verified', status: 'Healthy' },
          { icon: Globe, title: 'Ecosystem', desc: 'mail.platform.com', status: 'Verified' },
          { icon: Lock, title: 'Encapsulation', desc: 'TLS 1.3 Active', status: 'Secured' },
        ].map(item => (
          <div key={item.title} className="glass-card p-10 rounded-[48px] text-center transition-all hover:bg-white/5">
            <div className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center mx-auto mb-8 text-white/60">
              <item.icon className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2 serif-font">{item.title}</h3>
            <p className="text-[11px] text-slate-500 font-bold uppercase tracking-[0.2em] mb-6">{item.desc}</p>
            <span className="text-[10px] font-bold text-teal-400 uppercase tracking-[0.3em]">{item.status}</span>
          </div>
        ))}
      </div>

      <div className="glass-card rounded-[60px] p-16">
        <div className="flex items-center gap-6 mb-12">
           <div className="w-16 h-16 bg-rose-500/10 rounded-3xl flex items-center justify-center text-rose-400">
              <ShieldAlert className="w-8 h-8" />
           </div>
           <div>
             <h3 className="text-3xl font-bold text-white serif-font">Suppression Circle</h3>
             <p className="text-slate-400 text-lg font-medium opacity-60 italic">"Gently shielding your reputation by avoiding these nodes."</p>
           </div>
        </div>
        
        <form onSubmit={handleAdd} className="flex gap-6 mb-16">
          <input 
            type="email" 
            placeholder="Invite an email to suppress..." 
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            className="flex-1 px-8 py-6 glass-card rounded-full text-white outline-none border-none focus:bg-white/10 transition-all text-lg shadow-inner"
          />
          <button type="submit" className="px-12 py-6 bg-white text-slate-900 rounded-full font-bold text-lg hover:bg-sky-100 transition-all shadow-xl active:scale-95">
            Suppress
          </button>
        </form>

        <div className="space-y-6">
          {suppressionList.length > 0 ? suppressionList.map((email: any) => (
            <div key={email} className="flex items-center justify-between p-8 bg-white/5 rounded-[40px] border border-white/5 group hover:bg-white/10 transition-all">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-rose-400/10 rounded-2xl flex items-center justify-center text-rose-400">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <span className="text-lg font-bold text-white/80">{email}</span>
              </div>
              <button 
                onClick={() => onRemoveFromSuppression(email)}
                className="p-4 bg-white/5 hover:bg-rose-500 hover:text-white rounded-2xl text-white/20 transition-all"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          )) : (
            <div className="py-20 text-center border-2 border-dashed border-white/5 rounded-[48px]">
              <p className="text-slate-500 italic text-xl">The circle is clear. No active suppressions.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const LogsTable = ({ logs }: any) => {
  const navigate = useNavigate();
  const [logSearch, setLogSearch] = useState('');

  const filteredLogs = logs.filter((l: any) => 
    l.recipient.toLowerCase().includes(logSearch.toLowerCase()) ||
    l.subject.toLowerCase().includes(logSearch.toLowerCase()) ||
    l.status.toLowerCase().includes(logSearch.toLowerCase())
  );

  return (
    <div className="space-y-12 animate-in fade-in duration-1000 pb-20">
       <div className="px-4 flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <h2 className="text-4xl font-bold text-white serif-font">Atmosphere</h2>
            <p className="text-slate-400 mt-4 text-lg italic opacity-60">"Observing the journey of every expression."</p>
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto">
             <div className="relative flex-1 md:w-64">
                <Search className="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-white/20" />
                <input 
                  type="text" 
                  placeholder="Filter logs..." 
                  value={logSearch}
                  onChange={(e) => setLogSearch(e.target.value)}
                  className="w-full pl-12 pr-6 py-4 glass-card rounded-full text-white outline-none border-none focus:bg-white/10 transition-all text-xs"
                />
             </div>
             <button 
                onClick={() => {
                  if(confirm('Clear history forever?')) {
                    localStorage.removeItem('emailflow_logs');
                    window.location.reload();
                  }
                }} 
                className="p-4 bg-white/5 hover:bg-rose-500/10 text-white/20 hover:text-rose-400 rounded-2xl transition-all"
                title="Clear History"
              >
                <Trash2 className="w-5 h-5" />
             </button>
          </div>
       </div>

       {filteredLogs.length > 0 ? (
         <div className="glass-card rounded-[48px] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.5)] border-white/5">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-white/5 text-white/20 font-bold uppercase tracking-[0.3em] text-[10px]">
                  <tr>
                    <th className="px-10 py-10">Vitals</th>
                    <th className="px-10 py-10">Recipient</th>
                    <th className="px-10 py-10">Infrastructure</th>
                    <th className="px-10 py-10">Tracking</th>
                    <th className="px-10 py-10">Moment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredLogs.map((log: any) => (
                    <tr key={log.id} className="hover:bg-white/5 transition-all group">
                      <td className="px-10 py-10">
                        <div className="flex items-center gap-4">
                           <StatusBadge status={log.status} />
                           {log.sentAt === 'Just now' && (
                             <span className="w-2 h-2 bg-sky-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(56,189,248,0.5)]"></span>
                           )}
                        </div>
                      </td>
                      <td className="px-10 py-10">
                         <div className="flex flex-col">
                            <span className="text-white font-bold text-base group-hover:text-sky-300 transition-colors">{log.recipient}</span>
                            <span className="text-[10px] text-white/30 font-bold uppercase tracking-[0.2em] mt-1 italic">{log.template}</span>
                         </div>
                      </td>
                      <td className="px-10 py-10">
                         <div className="flex items-center gap-3 text-white/40 font-bold text-[10px] uppercase tracking-[0.3em]">
                            <Server className="w-4 h-4 text-sky-400/50" />
                            {log.provider}
                         </div>
                      </td>
                      <td className="px-10 py-10">
                         <div className="flex items-center gap-4">
                            <div className={`p-2 rounded-lg border ${log.isOpened ? 'bg-sky-500/10 text-sky-400 border-sky-500/20' : 'text-white/10 border-white/5'}`} title={log.isOpened ? `Opened ${log.openedAt}` : 'Not opened'}>
                               <Eye className="w-4 h-4" />
                            </div>
                            <div className={`p-2 rounded-lg border ${log.isClicked ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' : 'text-white/10 border-white/5'}`} title={log.isClicked ? `Clicked ${log.clickedAt}` : 'Not clicked'}>
                               <MousePointer2 className="w-4 h-4" />
                            </div>
                         </div>
                      </td>
                      <td className="px-10 py-10">
                        <div className="flex flex-col">
                           <span className="text-white/30 text-xs font-medium">{log.sentAt}</span>
                           <span className="text-[9px] text-white/10 font-bold uppercase tracking-widest mt-1">{log.device}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
         </div>
       ) : (
         <div className="py-40 text-center glass-card rounded-[60px] border-dashed border-2 border-white/5">
            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8">
               {logSearch ? <Search className="w-10 h-10 text-white/10" /> : <Activity className="w-10 h-10 text-white/10" />}
            </div>
            <h3 className="text-2xl font-bold text-white serif-font mb-4">{logSearch ? 'No matches found' : 'A Quiet Horizon'}</h3>
            <p className="text-slate-400 mb-10 max-w-sm mx-auto italic">
              {logSearch ? `Nothing in atmosphere matches "${logSearch}".` : 'Your transmission history is empty. Initiate an expression to see the flow.'}
            </p>
            {!logSearch && (
              <button 
                onClick={() => navigate('/templates')}
                className="px-10 py-4 bg-white text-slate-900 rounded-full font-bold text-sm hover:bg-sky-50 transition-all flex items-center gap-3 mx-auto shadow-2xl"
              >
                 Go to Expressions
                 <ArrowRight className="w-4 h-4" />
              </button>
            )}
         </div>
       )}
    </div>
  );
};

const SidebarItem = ({ to, icon: Icon, label }: any) => (
  <NavLink to={to} className={({ isActive }) => `flex items-center gap-5 px-8 py-5 rounded-[28px] transition-all duration-700 ${isActive ? 'bg-white text-slate-900 font-bold shadow-[0_0_30px_rgba(255,255,255,0.15)] scale-[1.05]' : 'text-white/40 hover:text-white hover:bg-white/5 font-medium'}`}>
    <Icon className={`w-6 h-6`} /><span className="text-sm tracking-wide">{label}</span>
  </NavLink>
);

const App = () => { return (<Router><Layout /></Router>); };

export default App;
