
import React, { useState, useRef, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { EmailLog, EmailStatus, EmailTemplate, TemplateCategory, TrackingConfig } from '../types';
import { generateEmailContent, analyzeSpamRisk } from '../services/geminiService';
import { GoogleGenAI } from "@google/genai";
import { 
  Wand2, Save, X, Loader2, Smartphone, Monitor, Code, Eye, Send, 
  Sparkles, CheckCircle2, Globe, ArrowRight,
  Mail, MousePointer2, BarChart2, ShieldCheck, Activity, AlertTriangle,
  Lightbulb, ShieldX, Info
} from 'lucide-react';

interface TemplateEditorProps {
  template: EmailTemplate | null;
  onClose: () => void;
  onSave: (updatedTemplate: EmailTemplate) => void;
  onSendTest?: (log: EmailLog) => void;
  suppressionList?: string[];
}

export const TemplateEditor: React.FC<TemplateEditorProps> = ({ template, onClose, onSave, onSendTest, suppressionList = [] }) => {
  const navigate = useNavigate();
  const [editedTemplate, setEditedTemplate] = useState<EmailTemplate>(
    template || {
      id: Math.random().toString(36).substr(2, 9),
      name: 'New Template',
      filename: 'new-template.html',
      subject: '',
      category: TemplateCategory.AUTH,
      lastUpdated: 'Just now',
      previewText: '',
      content: '<div style="font-family: sans-serif; padding: 20px;"><h1>Hello, {{user.firstName}}!</h1><p>Start your message here...</p></div>',
      trackingConfig: {
        trackOpens: true,
        trackClicks: true,
        trackUnsubscribes: false,
        utmSource: ''
      }
    }
  );

  const [activeTab, setActiveTab] = useState<'edit' | 'preview' | 'test'>('preview');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isOptimizingSubject, setIsOptimizingSubject] = useState(false);
  const [spamAnalysis, setSpamAnalysis] = useState<{ score: number, suggestions: string[] } | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [promptTone, setPromptTone] = useState('Professional');
  const [testEmail, setTestEmail] = useState('');
  const [isSendingTest, setIsSendingTest] = useState(false);
  const [testSent, setTestSent] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const isSuppressed = useMemo(() => suppressionList.includes(testEmail), [testEmail, suppressionList]);

  const hasUnsubscribe = useMemo(() => {
    return editedTemplate.content.includes('{{unsubscribe.url}}');
  }, [editedTemplate.content]);

  const isValidEmail = useMemo(() => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(testEmail);
  }, [testEmail]);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const content = await generateEmailContent(editedTemplate.name, promptTone, '');
      setEditedTemplate(prev => ({ ...prev, content }));
      setActiveTab('preview');
    } catch (error) {
      alert("Failed to generate content.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleOptimizeSubject = async () => {
    setIsOptimizingSubject(true);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Given the email template "${editedTemplate.name}" with content summary "${editedTemplate.previewText}", provide a high-performing, non-spammy subject line. Return ONLY the subject line text.`,
      });
      if (response.text) {
        setEditedTemplate(prev => ({ ...prev, subject: response.text.trim() }));
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsOptimizingSubject(false);
    }
  };

  const handleSpamAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const result = await analyzeSpamRisk(editedTemplate.subject, editedTemplate.content);
      setSpamAnalysis(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleInjectUnsubscribe = () => {
    const footer = `
      <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #999; text-align: center;">
        You are receiving this because you subscribed to our service.
        <br>
        <a href="{{unsubscribe.url}}" style="color: #666; text-decoration: underline;">Unsubscribe from this expression</a>
      </div>
    `;
    setEditedTemplate(prev => ({ ...prev, content: prev.content + footer }));
  };

  const handleSendTest = () => {
    if (!testEmail || !testEmail.includes('@') || isSuppressed) return;
    setIsSendingTest(true);
    
    setTimeout(() => {
      setIsSendingTest(false);
      setTestSent(true);
      
      const newLog: EmailLog = {
        id: `msg_${Math.random().toString(36).substr(2, 8)}`,
        recipient: testEmail,
        subject: editedTemplate.subject || editedTemplate.name,
        template: editedTemplate.filename,
        status: EmailStatus.DELIVERED,
        sentAt: 'Just now',
        provider: 'Postmark',
        device: Math.random() > 0.5 ? 'Desktop' : 'Mobile',
        isOpened: false,
        isClicked: false
      };

      if (onSendTest) {
        onSendTest(newLog);
      }
    }, 1500);
  };

  const handleViewLogs = () => {
    onClose();
    navigate('/logs');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 backdrop-blur-3xl p-8 animate-in fade-in duration-700">
      <div className="bg-[#1e293b]/50 border border-white/10 rounded-[64px] shadow-[0_0_100px_rgba(0,0,0,0.5)] w-full max-w-7xl h-full flex flex-col overflow-hidden relative">
        
        <div className="absolute top-[-100px] left-[-100px] w-80 h-80 bg-sky-500/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-100px] right-[-100px] w-80 h-80 bg-teal-500/10 rounded-full blur-[100px]"></div>

        <div className="flex items-center justify-between px-16 py-10 relative z-10 border-b border-white/5">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[10px] font-bold text-sky-400 uppercase tracking-[0.3em] px-3 py-1 bg-sky-400/10 rounded-full">{editedTemplate.category}</span>
              <span className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em]">{editedTemplate.filename}</span>
            </div>
            <h2 className="text-3xl font-bold text-white serif-font tracking-tight">{editedTemplate.name}</h2>
          </div>
          <button onClick={onClose} className="w-12 h-12 bg-white/5 hover:bg-white/10 text-white/40 hover:text-white rounded-full flex items-center justify-center transition-all">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 flex overflow-hidden relative z-10 px-16 py-8 gap-10">
           <div className="w-80 space-y-6 overflow-y-auto pr-2 custom-scrollbar">
              <div className="glass-card p-8 rounded-[40px]">
                 <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 bg-sky-400/20 rounded-xl flex items-center justify-center text-sky-400"><Sparkles className="w-5 h-5" /></div>
                    <h3 className="font-bold text-white serif-font text-lg">Vitality</h3>
                 </div>
                 <div className="space-y-4">
                    <button onClick={handleGenerate} disabled={isGenerating} className="w-full py-4 bg-white text-slate-900 rounded-full font-bold text-xs hover:bg-sky-50 transition-all flex items-center justify-center gap-2 active:scale-95">
                       {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
                       AI Refinement
                    </button>
                    <button onClick={handleOptimizeSubject} disabled={isOptimizingSubject} className="w-full py-4 bg-white/5 border border-white/10 text-white rounded-full font-bold text-xs hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                       {isOptimizingSubject ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lightbulb className="w-4 h-4" />}
                       Optimize Subject
                    </button>
                    <button onClick={handleSpamAnalysis} disabled={isAnalyzing} className="w-full py-4 bg-white/5 border border-white/10 text-white rounded-full font-bold text-xs hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                       {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Activity className="w-4 h-4" />}
                       Spam Shield
                    </button>
                 </div>
              </div>

              <div className="glass-card p-8 rounded-[40px]">
                 <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 bg-teal-400/20 rounded-xl flex items-center justify-center text-teal-400"><BarChart2 className="w-5 h-5" /></div>
                    <h3 className="font-bold text-white serif-font text-lg">Tracking</h3>
                 </div>
                 <div className="space-y-4">
                    <label className="flex items-center justify-between p-3 bg-white/5 rounded-2xl cursor-pointer hover:bg-white/10 transition-all">
                       <span className="text-xs text-white/60 font-medium">Track Opens</span>
                       <input 
                         type="checkbox" 
                         className="w-4 h-4 accent-sky-400" 
                         checked={editedTemplate.trackingConfig?.trackOpens} 
                         onChange={(e) => setEditedTemplate({
                           ...editedTemplate, 
                           trackingConfig: { ...editedTemplate.trackingConfig!, trackOpens: e.target.checked }
                         })}
                       />
                    </label>
                    <label className="flex items-center justify-between p-3 bg-white/5 rounded-2xl cursor-pointer hover:bg-white/10 transition-all">
                       <span className="text-xs text-white/60 font-medium">Track Clicks</span>
                       <input 
                         type="checkbox" 
                         className="w-4 h-4 accent-sky-400" 
                         checked={editedTemplate.trackingConfig?.trackClicks} 
                         onChange={(e) => setEditedTemplate({
                           ...editedTemplate, 
                           trackingConfig: { ...editedTemplate.trackingConfig!, trackClicks: e.target.checked }
                         })}
                       />
                    </label>
                 </div>
              </div>

              {!hasUnsubscribe && editedTemplate.category === TemplateCategory.MARKETING && (
                <div className="bg-rose-500/10 border border-rose-500/20 p-8 rounded-[40px] space-y-4">
                   <div className="flex items-center gap-3 text-rose-400">
                      <AlertTriangle className="w-5 h-5" />
                      <h4 className="font-bold serif-font text-base">Compliance</h4>
                   </div>
                   <p className="text-xs text-rose-400/60 font-medium italic">"Missing unsubscribe link. Critical for marketing expressions."</p>
                   <button 
                     onClick={handleInjectUnsubscribe}
                     className="w-full py-3 bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 border border-rose-500/30 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all"
                   >
                     Inject Unsubscribe Tag
                   </button>
                </div>
              )}
           </div>

           <div className="flex-1 flex flex-col glass-card rounded-[48px] overflow-hidden border-white/5">
              <div className="h-16 flex items-center px-10 border-b border-white/5 gap-8">
                 <button onClick={() => { setActiveTab('preview'); setTestSent(false); }} className={`text-[10px] font-bold tracking-[0.2em] uppercase transition-all ${activeTab === 'preview' ? 'text-white border-b-2 border-white pb-1' : 'text-white/30 hover:text-white/60'}`}>Live Preview</button>
                 <button onClick={() => { setActiveTab('test'); setTestSent(false); }} className={`text-[10px] font-bold tracking-[0.2em] uppercase transition-all ${activeTab === 'test' ? 'text-white border-b-2 border-white pb-1' : 'text-white/30 hover:text-white/60'}`}>Send Test</button>
                 <button onClick={() => { setActiveTab('edit'); setTestSent(false); }} className={`text-[10px] font-bold tracking-[0.2em] uppercase transition-all ${activeTab === 'edit' ? 'text-white border-b-2 border-white pb-1' : 'text-white/30 hover:text-white/60'}`}>Source</button>
              </div>

              <div className="flex-1 overflow-y-auto p-10 bg-black/10">
                 {activeTab === 'preview' && (
                   <div className={`bg-white rounded-[32px] shadow-2xl mx-auto overflow-hidden transition-all duration-700 text-slate-900 ${previewDevice === 'mobile' ? 'max-w-[375px]' : 'max-w-4xl'}`}>
                      <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                         <div className="flex flex-col">
                           <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Subject</span>
                           <h4 className="text-slate-900 font-bold italic text-sm">"{editedTemplate.subject || 'No Subject'}"</h4>
                         </div>
                         <div className="flex gap-2">
                            <button onClick={() => setPreviewDevice('desktop')} className={`p-2 rounded-lg ${previewDevice === 'desktop' ? 'bg-slate-200 text-slate-800' : 'text-slate-400'}`}><Monitor className="w-4 h-4" /></button>
                            <button onClick={() => setPreviewDevice('mobile')} className={`p-2 rounded-lg ${previewDevice === 'mobile' ? 'bg-slate-200 text-slate-800' : 'text-slate-400'}`}><Smartphone className="w-4 h-4" /></button>
                         </div>
                      </div>
                      <div dangerouslySetInnerHTML={{ __html: editedTemplate.content }} className="p-10 prose prose-slate max-w-none text-slate-800" />
                   </div>
                 )}

                 {activeTab === 'edit' && (
                   <textarea ref={textareaRef} className="w-full h-full bg-transparent text-white/70 font-mono text-xs leading-relaxed outline-none resize-none p-4" value={editedTemplate.content} onChange={(e) => setEditedTemplate({...editedTemplate, content: e.target.value})} spellCheck={false} />
                 )}

                 {activeTab === 'test' && (
                    <div className="flex flex-col items-center justify-center h-full text-center space-y-8 animate-in fade-in zoom-in duration-500">
                       {!testSent ? (
                         <>
                            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center text-white/10"><Mail className="w-12 h-12" /></div>
                            <div className="max-w-md w-full">
                               <h3 className="text-2xl font-bold text-white serif-font mb-2">Initiate Transmission</h3>
                               <p className="text-slate-400 mb-6 italic text-sm opacity-60">Validate the delivery atmosphere to a specific node.</p>
                               
                               <div className="relative mb-6">
                                 <input 
                                   type="email" 
                                   placeholder="recipient@example.com" 
                                   value={testEmail}
                                   onChange={(e) => setTestEmail(e.target.value)}
                                   className={`w-full px-8 py-5 bg-white/5 border rounded-full text-white text-center text-lg outline-none transition-all shadow-inner ${isSuppressed ? 'border-rose-500/50 focus:bg-rose-500/5' : 'border-transparent focus:bg-white/10'}`}
                                 />
                                 {isSuppressed && (
                                   <div className="absolute -bottom-8 left-0 right-0 flex items-center justify-center gap-2 text-rose-400 animate-in slide-in-from-top-1">
                                      <ShieldX className="w-3 h-3" />
                                      <span className="text-[10px] font-bold uppercase tracking-widest">Node is in Suppression Circle</span>
                                   </div>
                                 )}
                               </div>

                               <button 
                                 onClick={handleSendTest} 
                                 disabled={isSendingTest || !isValidEmail || isSuppressed} 
                                 className={`w-full py-5 rounded-full font-bold text-sm transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3 ${isSuppressed ? 'bg-slate-800 text-white/20 cursor-not-allowed' : 'bg-sky-500 text-white hover:bg-sky-400 shadow-[0_0_40px_rgba(56,189,248,0.2)]'}`}
                               >
                                  {isSendingTest ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-4 h-4" />}
                                  {isSendingTest ? "Disseminating..." : "Launch Expression"}
                               </button>
                            </div>
                         </>
                       ) : (
                         <div className="space-y-6 animate-in zoom-in fade-in duration-700">
                            <div className="w-24 h-24 bg-teal-500/20 rounded-full flex items-center justify-center text-teal-400 mx-auto shadow-[0_0_60px_rgba(45,212,191,0.2)]">
                               <CheckCircle2 className="w-12 h-12" />
                            </div>
                            <h3 className="text-3xl font-bold text-white serif-font">Successful Arrival</h3>
                            <p className="text-slate-400 italic text-base max-w-sm mx-auto">"Expression confirmed. Node response nominal."</p>
                            <div className="flex flex-col gap-3 mt-8">
                               <button 
                                 onClick={handleViewLogs}
                                 className="px-10 py-4 bg-white text-slate-900 rounded-full font-bold text-xs hover:bg-sky-50 transition-all flex items-center gap-2 mx-auto shadow-2xl"
                               >
                                  Atmosphere Logs
                                  <ArrowRight className="w-3 h-3" />
                               </button>
                               <button onClick={() => { setTestSent(false); setTestEmail(''); }} className="text-white/20 text-[10px] font-bold uppercase tracking-[0.3em] hover:text-white transition-colors">Re-transmit</button>
                            </div>
                         </div>
                       )}
                    </div>
                 )}
              </div>
           </div>
        </div>

        <div className="h-24 flex items-center justify-between px-16 border-t border-white/5 relative z-10 bg-[#1e293b]/30">
           <div className="flex items-center gap-3 text-white/20 font-bold uppercase tracking-[0.2em] text-[9px]">
              <ShieldCheck className="w-4 h-4" />
              Verified Infrastructure expression
           </div>
           <div className="flex gap-4">
              <button onClick={onClose} className="px-8 py-4 text-white/40 hover:text-white font-bold tracking-widest text-xs transition-colors">Dismiss</button>
              <button onClick={() => { onSave(editedTemplate); setIsSaved(true); setTimeout(() => setIsSaved(false), 2000); }} className={`px-10 py-4 rounded-full font-bold text-xs transition-all shadow-2xl active:scale-95 ${isSaved ? 'bg-teal-500 text-white' : 'bg-white text-slate-900 hover:bg-sky-50'}`}>
                 {isSaved ? "Master Updated" : "Apply Changes"}
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};
