import React, { useState } from 'react';
import { Send, CheckCircle2, MessageSquare, Phone, Mail, HelpCircle } from 'lucide-react';
import { Inquiry } from '../types';
import { BUSINESS_DETAILS, PROGRAMS } from '../data/gymData';

interface ContactFormProps {
  preselectedProgram?: string;
  onSuccessSubmit?: (newInquiry: Inquiry) => void;
}

export default function ContactForm({ preselectedProgram = '', onSuccessSubmit }: ContactFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [program, setProgram] = useState(preselectedProgram || 'general');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [inquiryCode, setInquiryCode] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !phone) {
      alert('Please fill in your Name and Phone Number.');
      return;
    }

    const code = `KNG-${Math.floor(1000 + Math.random() * 9000)}`;
    setInquiryCode(code);

    const newInquiry: Inquiry = {
      id: Math.random().toString(36).substring(2, 9),
      name,
      phone,
      email: email || 'N/A',
      program,
      message: message || 'N/A',
      date: new Date().toLocaleDateString(),
      status: 'New'
    };

    // Save to local storage for realistic persistence
    const existing: Inquiry[] = JSON.parse(localStorage.getItem('kings_gym_inquiries') || '[]');
    existing.unshift(newInquiry);
    localStorage.setItem('kings_gym_inquiries', JSON.stringify(existing));

    if (onSuccessSubmit) {
      onSuccessSubmit(newInquiry);
    }

    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setPhone('');
    setEmail('');
    setProgram('general');
    setMessage('');
    setSubmitted(false);
  };

  // Pre-formatted text for instant WhatsApp follow-up
  const handleWhatsAppRedirect = () => {
    const formattedProgramName = PROGRAMS.find(p => p.id === program)?.title || 'General Fitness';
    const text = `Hello Kings Gym Palakollu! I just filled out an inquiry form (Ref: ${inquiryCode}). Here are my details:
- Name: ${name}
- Phone: ${phone}
- Email: ${email || 'Not provided'}
- Goal/Program: ${formattedProgramName}
- Message: ${message || 'Looking to join!'}
Please let me know about slot availability and registrations. Thank you!`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${BUSINESS_DETAILS.whatsapp.replace(/[^0-9]/g, '')}?text=${encodedText}`;
    window.open(whatsappUrl, '_blank');
  };

  if (submitted) {
    return (
      <div className="glass-panel p-8 rounded-2xl border-2 border-gold-500/30 text-center animate-fade-in">
        <div className="flex justify-center mb-6">
          <div className="bg-gold-500/10 p-4 rounded-full border border-gold-500/40">
            <CheckCircle2 className="h-12 w-12 text-gold-400" />
          </div>
        </div>

        <h3 className="font-display font-extrabold text-2xl text-white mb-2">
          Enquiry Submitted Successfully!
        </h3>
        <p className="text-sm text-gray-300 max-w-md mx-auto leading-relaxed mb-6">
          Thank you, <strong className="text-white">{name}</strong>. Your inquiry reference is <strong className="text-gold-400 font-mono font-bold">{inquiryCode}</strong>. Our training desk will contact you shortly!
        </p>

        <div className="bg-zinc-900/80 p-5 rounded-xl border border-zinc-800 text-left max-w-md mx-auto mb-8 space-y-2 text-xs">
          <div className="flex justify-between border-b border-zinc-800 pb-2">
            <span className="text-gray-400">Reference:</span>
            <span className="text-white font-mono font-bold">{inquiryCode}</span>
          </div>
          <div className="flex justify-between border-b border-zinc-800 pb-2">
            <span className="text-gray-400">Target Goal:</span>
            <span className="text-white uppercase font-bold">
              {PROGRAMS.find(p => p.id === program)?.title || 'General Fitness'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Status:</span>
            <span className="text-gold-400 font-bold uppercase font-mono tracking-widest">Awaiting Contact</span>
          </div>
        </div>

        {/* Dynamic CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
          <button
            onClick={handleWhatsAppRedirect}
            className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-lg shadow-emerald-500/10 transition-transform active:scale-[0.98] flex items-center justify-center space-x-2 cursor-pointer"
          >
            <MessageSquare className="h-4 w-4" />
            <span>Send details via WhatsApp</span>
          </button>
          
          <button
            onClick={resetForm}
            className="w-full py-3.5 bg-zinc-900 hover:bg-zinc-800 text-gray-400 hover:text-white text-xs font-semibold uppercase tracking-wider rounded-lg border border-zinc-800 cursor-pointer"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-zinc-800 relative">
      <div className="absolute top-0 right-0 w-24 h-24 bg-gold-500/5 rounded-full blur-2xl pointer-events-none" />

      <h3 className="font-display font-extrabold text-xl text-white mb-2">
        Get Started Today
      </h3>
      <p className="text-xs text-gray-400 mb-6">
        Submit your details and get a <strong>FREE 1-Day Workout Pass</strong> & consultation.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div>
          <label className="block text-[10px] uppercase tracking-wider text-gray-400 font-semibold font-mono mb-1.5">
            Full Name <span className="text-gold-400">*</span>
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ramesh Kumar"
            className="w-full bg-zinc-900/80 border border-zinc-800/80 rounded-lg py-3 px-4 text-sm text-white focus:border-gold-500/50 focus:outline-none placeholder-gray-600"
          />
        </div>

        {/* Contact Info (Phone / Email grid) */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-gray-400 font-semibold font-mono mb-1.5">
              Phone Number <span className="text-gold-400">*</span>
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. +91 98765 43210"
              className="w-full bg-zinc-900/80 border border-zinc-800/80 rounded-lg py-3 px-4 text-sm text-white font-mono focus:border-gold-500/50 focus:outline-none placeholder-gray-600"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-gray-400 font-semibold font-mono mb-1.5">
              Email Address (Optional)
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. name@example.com"
              className="w-full bg-zinc-900/80 border border-zinc-800/80 rounded-lg py-3 px-4 text-sm text-white focus:border-gold-500/50 focus:outline-none placeholder-gray-600"
            />
          </div>
        </div>

        {/* Primary Fitness Goal / Program Select */}
        <div>
          <label className="block text-[10px] uppercase tracking-wider text-gray-400 font-semibold font-mono mb-1.5">
            Select Fitness Program / Goal
          </label>
          <select
            value={program}
            onChange={(e) => setProgram(e.target.value)}
            className="w-full bg-zinc-900/80 border border-zinc-800/80 rounded-lg py-3 px-4 text-sm text-white focus:border-gold-500/50 focus:outline-none cursor-pointer"
          >
            <option value="general">General Fitness & Gym Access</option>
            {PROGRAMS.map((prog) => (
              <option key={prog.id} value={prog.id}>
                {prog.title}
              </option>
            ))}
          </select>
        </div>

        {/* Message / Remarks */}
        <div>
          <label className="block text-[10px] uppercase tracking-wider text-gray-400 font-semibold font-mono mb-1.5">
            Enquiry Message (Optional)
          </label>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your target, injuries, or preferred timings..."
            className="w-full bg-zinc-900/80 border border-zinc-800/80 rounded-lg py-3 px-4 text-sm text-white focus:border-gold-500/50 focus:outline-none placeholder-gray-600 resize-none"
          />
        </div>

        {/* Action Button */}
        <button
          type="submit"
          className="w-full py-3.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-black text-xs font-bold tracking-widest uppercase rounded-lg shadow-lg shadow-gold-500/15 hover:shadow-gold-500/25 transition-all hover:scale-[1.01] active:scale-[0.98] flex items-center justify-center space-x-2 cursor-pointer mt-2"
        >
          <Send className="h-4 w-4" />
          <span>Submit Registration Form</span>
        </button>
      </form>
    </div>
  );
}
