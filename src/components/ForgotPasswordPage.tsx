import { Page } from '../App';
import { DollarSign, Mail, ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { sendForgotPassword, getFirebaseErrorMessage } from '../lib/auth';

interface ForgotPasswordPageProps {
  onNavigate: (page: Page) => void;
}

const Spinner = () => (
  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
  </svg>
);

export function ForgotPasswordPage({ onNavigate }: ForgotPasswordPageProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: { preventDefault(): void }) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await sendForgotPassword(email);
      setSuccess(true);
    } catch (err: unknown) {
      const code = (err as { code?: string }).code ?? '';
      setError(getFirebaseErrorMessage(code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left — Brand Panel */}
      <div className="hidden lg:flex lg:w-[45%] bg-gradient-to-br from-blue-700 via-indigo-600 to-indigo-700 flex-col justify-between p-12 text-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center">
            <DollarSign className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold tracking-wide">JCASH</span>
        </div>

        <div>
          <h2 className="text-4xl font-bold leading-tight mb-4">
            Forgot your<br />password?
          </h2>
          <p className="text-blue-100 text-lg leading-relaxed">
            No worries — it happens to everyone. We'll send a secure reset link straight to your inbox.
          </p>

          <div className="mt-10 space-y-4">
            {[
              'Link expires in 1 hour',
              'One-time use only',
              'Bank-level security',
            ].map(f => (
              <div key={f} className="flex items-center gap-3 text-blue-100">
                <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-sm">{f}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-blue-200 text-xs">© {new Date().getFullYear()} JCASH. All rights reserved.</p>
      </div>

      {/* Right — Form */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 bg-gray-50">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center justify-center gap-2 mb-8">
            <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">JCASH</span>
          </div>

          <button onClick={() => onNavigate('signin')}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Sign in
          </button>

          {success ? (
            <div>
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Check your inbox</h1>
              <p className="text-gray-500 text-sm mb-2">
                We sent a password reset link to
              </p>
              <p className="text-gray-900 font-semibold text-sm mb-8">{email}</p>

              <div className="rounded-2xl bg-blue-50 border border-blue-200 px-4 py-3 mb-6">
                <p className="text-xs text-blue-700">
                  Didn't receive it? Check your spam folder or wait a few minutes before trying again.
                </p>
              </div>

              <button onClick={() => onNavigate('signin')}
                className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200">
                Back to Sign in <ArrowRight className="w-4 h-4" />
              </button>

              <p className="mt-4 text-center text-sm text-gray-500">
                Wrong email?{' '}
                <button onClick={() => { setSuccess(false); setEmail(''); }}
                  className="text-blue-600 hover:text-blue-700 font-semibold">
                  Try again
                </button>
              </p>
            </div>
          ) : (
            <>
              <h1 className="text-3xl font-bold text-gray-900 mb-1">Reset password</h1>
              <p className="text-gray-500 text-sm mb-8">
                Enter your email and we'll send you a reset link.
              </p>

              {error && (
                <div className="mb-5 flex items-start gap-3 rounded-2xl bg-red-50 border border-red-200 px-4 py-3">
                  <svg className="w-4 h-4 text-red-500 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
                  </svg>
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                      placeholder="you@email.com" required
                      className="w-full h-12 pl-11 pr-4 rounded-2xl border-2 border-gray-200 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all" />
                  </div>
                </div>

                <button type="submit" disabled={loading}
                  className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl transition-all disabled:opacity-60 flex items-center justify-center gap-2 shadow-lg shadow-blue-200 mt-2">
                  {loading ? <><Spinner /> Sending…</> : <>Send reset link <ArrowRight className="w-4 h-4" /></>}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-gray-500">
                Remember your password?{' '}
                <button onClick={() => onNavigate('signin')} className="text-blue-600 hover:text-blue-700 font-semibold">
                  Sign in
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
