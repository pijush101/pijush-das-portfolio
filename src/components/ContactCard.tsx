import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Copy, Check, Github, Linkedin } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function ContactCard() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
      setTimeout(() => setStatus('idle'), 4000);
    }, 1500);
  };

  const copyToClipboard = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    setCopiedField(type);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 font-sans">
      
      {/* Narrative coordinates card */}
      <div className="lg:col-span-5 space-y-6">
        <div>
          <span className="font-mono text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase">
            Let's Collaborate
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Put a dent in the universe.
          </h2>
          <p className="mt-4 font-sans text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
            Great ideas are rare, but great execution is rarer. If you appreciate clean architectures, meticulous data analysis, and software built with pure, uncompromised integrity, let's write the next chapter.
          </p>
        </div>

        {/* Actionable coordinates contact lines */}
        <div className="space-y-4">
          
          {/* Email */}
          <div className="flex items-center justify-between rounded-xl border bg-white p-4 border-zinc-100 dark:bg-zinc-950 dark:border-zinc-900">
            <div className="flex items-center space-x-3.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-50 dark:bg-zinc-900">
                <Mail className="h-4.5 w-4.5 text-zinc-900 dark:text-white" />
              </div>
              <div>
                <span className="font-mono text-[9px] font-bold text-zinc-400 block">EMAIL ENQUIRIES</span>
                <span className="font-sans text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                  {PERSONAL_INFO.email}
                </span>
              </div>
            </div>
            <button
              id="copy-email-btn"
              onClick={() => copyToClipboard(PERSONAL_INFO.email, 'email')}
              className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-200 text-zinc-400 hover:text-zinc-950 transition-colors dark:border-zinc-850 dark:hover:text-white"
              title="Copy email to clipboard"
            >
              {copiedField === 'email' ? <Check className="h-3.5 w-3.5 text-zinc-950 dark:text-white" /> : <Copy className="h-3.5 w-3.5" />}
            </button>
          </div>

          {/* Phone */}
          <div className="flex items-center justify-between rounded-xl border bg-white p-4 border-zinc-100 dark:bg-zinc-950 dark:border-zinc-900">
            <div className="flex items-center space-x-3.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-50 dark:bg-zinc-900">
                <Phone className="h-4.5 w-4.5 text-zinc-900 dark:text-white" />
              </div>
              <div>
                <span className="font-mono text-[9px] font-bold text-zinc-400 block">DIRECT TELEPHONE</span>
                <span className="font-sans text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                  +91 {PERSONAL_INFO.phone}
                </span>
              </div>
            </div>
            <button
              id="copy-phone-btn"
              onClick={() => copyToClipboard(PERSONAL_INFO.phone, 'phone')}
              className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-200 text-zinc-400 hover:text-zinc-950 transition-colors dark:border-zinc-850 dark:hover:text-white"
              title="Copy phone to clipboard"
            >
              {copiedField === 'phone' ? <Check className="h-3.5 w-3.5 text-zinc-950 dark:text-white" /> : <Copy className="h-3.5 w-3.5" />}
            </button>
          </div>

          {/* Location */}
          <div className="flex items-center rounded-xl border bg-white p-4 border-zinc-100 dark:bg-zinc-950 dark:border-zinc-900">
            <div className="flex items-center space-x-3.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-50 dark:bg-zinc-900">
                <MapPin className="h-4.5 w-4.5 text-zinc-900 dark:text-white" />
              </div>
              <div>
                <span className="font-mono text-[9px] font-bold text-zinc-400 block">REGIONAL MATRIX</span>
                <span className="font-sans text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                  {PERSONAL_INFO.location}
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Modern interactive message console */}
      <div className="lg:col-span-7">
        <form
          id="contact-form"
          onSubmit={handleSubmit}
          className="rounded-2xl border bg-white p-6 shadow-xs dark:bg-zinc-950 dark:border-zinc-900 border-zinc-100 space-y-4"
        >
          <span className="font-mono text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase">
            Inquiry Dispatch Engine
          </span>

          <div className="space-y-4">
            
            {/* Sender Name */}
            <div className="space-y-1">
              <label htmlFor="form-name" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 block">
                Your Full Name:
              </label>
              <input
                id="form-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Steve Wozniak"
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-800 placeholder-zinc-400 focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:focus:border-white dark:focus:ring-white"
              />
            </div>

            {/* Sender Email */}
            <div className="space-y-1">
              <label htmlFor="form-email" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 block">
                Your Correspondence Email:
              </label>
              <input
                id="form-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="woz@apple.com"
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-800 placeholder-zinc-400 focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:focus:border-white dark:focus:ring-white"
              />
            </div>

            {/* Inquiry specifications */}
            <div className="space-y-1">
              <label htmlFor="form-message" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 block">
                Technical Specifications / Inquiry:
              </label>
              <textarea
                id="form-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your project requirements or data modeling needs in detail..."
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-800 placeholder-zinc-400 focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:focus:border-white dark:focus:ring-white resize-none"
              />
            </div>

          </div>

          <div className="pt-2 flex items-center justify-between">
            
            {/* Status alerts */}
            <div>
              {status === 'success' && (
                <span className="flex items-center space-x-1.5 text-xs font-medium text-zinc-900 dark:text-white">
                  <CheckCircle2 className="h-4 w-4 text-zinc-900 dark:text-white" />
                  <span>Inquiry Dispatched Successfully!</span>
                </span>
              )}
            </div>

            {/* Send button */}
            <button
              id="submit-contact-form"
              type="submit"
              disabled={status === 'sending' || status === 'success'}
              className="flex items-center space-x-2 rounded-xl bg-zinc-900 text-white px-6 py-3 text-xs font-bold transition-all hover:bg-zinc-800 disabled:opacity-50 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100"
            >
              {status === 'sending' ? (
                <>
                  <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-zinc-400 border-t-white" />
                  <span>Dispatching...</span>
                </>
              ) : (
                <>
                  <Send className="h-3.5 w-3.5" />
                  <span>Transmit Message</span>
                </>
              )}
            </button>

          </div>

        </form>
      </div>

    </div>
  );
}
