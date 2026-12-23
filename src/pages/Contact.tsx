import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, Mail, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { useMode } from '../contexts/ModeContext';

type Status = 'idle' | 'sending' | 'success' | 'error';

const Contact = () => {
  const { mode } = useMode();
  const isDark = mode === 'developer';

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: '28e165bd-5a08-4080-b136-801eb30055d4',
          name: form.name,
          email: form.email,
          message: form.message,
          botcheck: '',
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
        setErrorMsg(data.message ?? 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Network error. Please check your connection and try again.');
    }
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-black text-white' : 'bg-zinc-50 text-zinc-900'} px-4 py-12 sm:py-20`}>
      <div className="w-full max-w-xl mx-auto">

        {/* Back link */}
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-300 transition-colors mb-8"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to portfolio
        </Link>

        {/* Card */}
        <div className={`rounded-2xl border px-6 py-8 sm:px-8 sm:py-10 ${isDark ? 'bg-zinc-950 border-white/[0.06]' : 'bg-white border-zinc-200'}`}>

          {/* Heading */}
          <div className="mb-8">
            <h1 className={`text-2xl sm:text-3xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-zinc-900'}`}>
              Contact me
            </h1>
            <p className={`mt-2 text-sm ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
              Fill in the form below or email me directly at{' '}
              <a
                href="mailto:lawankaranshuman@gmail.com"
                className="text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
              >
                lawankaranshuman@gmail.com
              </a>
            </p>
          </div>

          {/* Success state */}
          {status === 'success' ? (
            <div className="flex flex-col items-center gap-4 py-10 text-center">
              <CheckCircle className="w-12 h-12 text-emerald-400" strokeWidth={1.5} />
              <div>
                <p className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-zinc-900'}`}>Message sent!</p>
                <p className={`text-sm mt-1 ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                  Thanks for reaching out. I'll get back to you soon.
                </p>
              </div>
              <button
                onClick={() => setStatus('idle')}
                className="mt-2 text-sm text-emerald-400 hover:text-emerald-300 transition-colors underline underline-offset-4"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Hidden botcheck */}
              <input type="checkbox" name="botcheck" className="hidden" readOnly />

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}
                >
                  Name <span className="text-emerald-400">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={`w-full rounded-lg px-4 py-2.5 text-sm border outline-none transition-colors focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/40 ${
                    isDark
                      ? 'bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-600'
                      : 'bg-zinc-50 border-zinc-200 text-zinc-900 placeholder:text-zinc-400'
                  }`}
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}
                >
                  Email <span className="text-emerald-400">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={`w-full rounded-lg px-4 py-2.5 text-sm border outline-none transition-colors focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/40 ${
                    isDark
                      ? 'bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-600'
                      : 'bg-zinc-50 border-zinc-200 text-zinc-900 placeholder:text-zinc-400'
                  }`}
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}
                >
                  Message <span className="text-emerald-400">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="What's on your mind?"
                  className={`w-full rounded-lg px-4 py-2.5 text-sm border outline-none transition-colors resize-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/40 ${
                    isDark
                      ? 'bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-600'
                      : 'bg-zinc-50 border-zinc-200 text-zinc-900 placeholder:text-zinc-400'
                  }`}
                />
              </div>

              {/* Error message */}
              {status === 'error' && (
                <div className="flex items-start gap-2.5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3">
                  <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-400">{errorMsg}</p>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 active:scale-[0.98] text-black font-semibold text-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100"
              >
                {status === 'sending' ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send message
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
