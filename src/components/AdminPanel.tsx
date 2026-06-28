import { useState, useEffect } from 'react';
import { Shield, Trash2, CheckCircle, RefreshCcw, Users, TrendingUp, Check, AlertCircle, X } from 'lucide-react';
import { Inquiry } from '../types';
import { PROGRAMS } from '../data/gymData';

interface AdminPanelProps {
  triggerRefresh: boolean;
  onClose: () => void;
}

export default function AdminPanel({ triggerRefresh, onClose }: AdminPanelProps) {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('All');

  const loadInquiries = () => {
    const list: Inquiry[] = JSON.parse(localStorage.getItem('kings_gym_inquiries') || '[]');
    setInquiries(list);
  };

  useEffect(() => {
    loadInquiries();
  }, [triggerRefresh]);

  const updateStatus = (id: string, nextStatus: 'New' | 'Contacted' | 'Enrolled') => {
    const list: Inquiry[] = JSON.parse(localStorage.getItem('kings_gym_inquiries') || '[]');
    const updated = list.map(item => {
      if (item.id === id) {
        return { ...item, status: nextStatus };
      }
      return item;
    });
    localStorage.setItem('kings_gym_inquiries', JSON.stringify(updated));
    loadInquiries();
  };

  const deleteInquiry = (id: string) => {
    if (confirm('Are you sure you want to delete this inquiry?')) {
      const list: Inquiry[] = JSON.parse(localStorage.getItem('kings_gym_inquiries') || '[]');
      const filtered = list.filter(item => item.id !== id);
      localStorage.setItem('kings_gym_inquiries', JSON.stringify(filtered));
      loadInquiries();
    }
  };

  const clearAll = () => {
    if (confirm('Reset CRM database? This clears all test inquiries.')) {
      localStorage.removeItem('kings_gym_inquiries');
      loadInquiries();
    }
  };

  const totalLeads = inquiries.length;
  const contactedLeads = inquiries.filter(i => i.status === 'Contacted').length;
  const enrolledLeads = inquiries.filter(i => i.status === 'Enrolled').length;
  const newLeads = inquiries.filter(i => i.status === 'New').length;
  const conversionRate = totalLeads > 0 ? Math.round((enrolledLeads / totalLeads) * 100) : 0;

  const filteredInquiries = filterStatus === 'All'
    ? inquiries
    : inquiries.filter(i => i.status === filterStatus);

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0b0b0b] border border-gold-500/20 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl shadow-black">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-zinc-950 to-zinc-900 px-6 py-4 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gold-500/10 p-2 rounded-lg border border-gold-500/20">
              <Shield className="h-5 w-5 text-gold-400" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-white">Kings Gym Leads CRM</h3>
              <p className="text-[10px] text-gray-400 font-mono">Administrative Control Board</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-zinc-800 rounded-md text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 border-b border-zinc-800 bg-zinc-950/40">
          <div className="p-4 border-r border-zinc-800/60 text-center">
            <span className="text-[9px] uppercase tracking-widest text-gray-500 font-bold font-mono">Total Leads</span>
            <div className="text-2xl font-extrabold text-white font-mono mt-1">{totalLeads}</div>
          </div>
          <div className="p-4 border-r border-zinc-800/60 text-center">
            <span className="text-[9px] uppercase tracking-widest text-gold-400 font-bold font-mono">New</span>
            <div className="text-2xl font-extrabold text-gold-400 font-mono mt-1">{newLeads}</div>
          </div>
          <div className="p-4 border-r border-zinc-800/60 text-center">
            <span className="text-[9px] uppercase tracking-widest text-emerald-400 font-bold font-mono">Enrolled</span>
            <div className="text-2xl font-extrabold text-emerald-400 font-mono mt-1">{enrolledLeads}</div>
          </div>
          <div className="p-4 text-center">
            <span className="text-[9px] uppercase tracking-widest text-blue-400 font-bold font-mono">Conv. Rate</span>
            <div className="text-2xl font-extrabold text-blue-400 font-mono mt-1">{conversionRate}%</div>
          </div>
        </div>

        {/* Filters and actions bar */}
        <div className="p-4 border-b border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-zinc-950/20">
          <div className="flex flex-wrap gap-1.5">
            {['All', 'New', 'Contacted', 'Enrolled'].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-3 py-1.5 rounded-md text-[10px] font-bold tracking-wider uppercase border cursor-pointer transition-colors ${
                  filterStatus === st
                    ? 'bg-gold-500/10 text-gold-400 border-gold-500/40'
                    : 'bg-zinc-900/40 text-gray-400 border-zinc-800 hover:text-white'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={loadInquiries}
              className="p-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-gray-300 hover:text-white rounded-lg text-xs cursor-pointer flex items-center space-x-1"
            >
              <RefreshCcw className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Refresh</span>
            </button>
            <button
              onClick={clearAll}
              disabled={inquiries.length === 0}
              className="p-2 bg-red-950/20 hover:bg-red-950/40 border border-red-900/30 text-red-400 rounded-lg text-xs cursor-pointer flex items-center space-x-1 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Lead Rows Table */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#080808]">
          {filteredInquiries.length === 0 ? (
            <div className="py-16 text-center">
              <AlertCircle className="h-8 w-8 text-gray-600 mx-auto mb-3" />
              <p className="text-sm text-gray-400">No matching inquiries found in CRM database.</p>
              <p className="text-xs text-gray-600 mt-1">Submit inquiries through the contact form to view them here.</p>
            </div>
          ) : (
            filteredInquiries.map((inq) => (
              <div
                key={inq.id}
                className="bg-zinc-900/40 border border-zinc-800/80 rounded-xl p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 hover:border-zinc-700 transition-colors"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-bold text-white">{inq.name}</span>
                    <span className="text-[10px] font-mono bg-zinc-800 text-gray-400 px-2 py-0.5 rounded border border-zinc-700/60">
                      {inq.id}
                    </span>
                    <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded font-mono ${
                      inq.status === 'New'
                        ? 'bg-gold-500/10 text-gold-400 border border-gold-500/20'
                        : inq.status === 'Contacted'
                        ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                        : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    }`}>
                      {inq.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-gray-400 font-mono">
                    <div>
                      <span className="text-[10px] text-gray-500 uppercase block">Phone</span>
                      <a href={`tel:${inq.phone}`} className="text-white hover:underline">{inq.phone}</a>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-500 uppercase block">Email</span>
                      <span className="text-gray-300 truncate block">{inq.email}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-500 uppercase block">Target Goal</span>
                      <span className="text-gold-400 font-bold uppercase">
                        {PROGRAMS.find(p => p.id === inq.program)?.title || 'General Gym'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-500 uppercase block">Submitted</span>
                      <span className="text-gray-300">{inq.date}</span>
                    </div>
                  </div>

                  {inq.message && inq.message !== 'N/A' && (
                    <div className="bg-zinc-950/60 p-2.5 rounded-lg border border-zinc-900 text-xs text-gray-300 leading-relaxed mt-2 font-light">
                      <strong className="text-[10px] text-gray-500 block mb-0.5">Remarks / Message:</strong>
                      "{inq.message}"
                    </div>
                  )}
                </div>

                {/* Lead Action Controls */}
                <div className="flex md:flex-col items-stretch justify-end gap-1.5 border-t border-zinc-800/80 pt-3 md:pt-0 md:border-t-0 pl-0 md:pl-4">
                  {inq.status !== 'Enrolled' && (
                    <div className="flex gap-1">
                      {inq.status === 'New' && (
                        <button
                          onClick={() => updateStatus(inq.id, 'Contacted')}
                          className="px-2.5 py-1.5 bg-blue-950/40 hover:bg-blue-900/30 border border-blue-900/40 text-blue-400 hover:text-blue-300 text-[10px] font-bold uppercase tracking-wider rounded cursor-pointer transition-colors flex items-center justify-center space-x-1"
                        >
                          <Check className="h-3 w-3" />
                          <span>Contacted</span>
                        </button>
                      )}
                      <button
                        onClick={() => updateStatus(inq.id, 'Enrolled')}
                        className="px-2.5 py-1.5 bg-emerald-950/40 hover:bg-emerald-900/30 border border-emerald-900/40 text-emerald-400 hover:text-emerald-300 text-[10px] font-bold uppercase tracking-wider rounded cursor-pointer transition-colors flex items-center justify-center space-x-1"
                      >
                        <CheckCircle className="h-3 w-3" />
                        <span>Enroll Member</span>
                      </button>
                    </div>
                  )}
                  <button
                    onClick={() => deleteInquiry(inq.id)}
                    className="p-1.5 hover:bg-red-950/20 text-gray-500 hover:text-red-400 rounded cursor-pointer transition-colors self-center md:self-end mt-1"
                    title="Delete Lead Record"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="bg-zinc-950 px-6 py-4 border-t border-zinc-800 text-center text-[10px] text-gray-500 font-mono">
          © {new Date().getFullYear()} The Kings Gym Palakollu. Secured Client Database (Local Sandboxed Session).
        </div>
      </div>
    </div>
  );
}
