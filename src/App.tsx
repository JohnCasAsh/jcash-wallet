import { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { DownloadPage } from './components/DownloadPage';
import { SignInPage } from './components/SignInPage';
import { CreateAccountPage } from './components/CreateAccountPage';
import { ForgotPasswordPage } from './components/ForgotPasswordPage';
import { Dashboard } from './components/Dashboard';
import { AddMoneyPage } from './components/AddMoneyPage';
import { PaymentMethodsPage } from './components/PaymentMethodsPage';
import { TransactionHistoryPage } from './components/TransactionHistoryPage';
import { ProfilePage } from './components/ProfilePage';
import { onAuthChange, signOutUser, checkGoogleRedirectResult } from './lib/auth';
import { createUserProfile } from './lib/db';

export type Page = 'landing' | 'download' | 'signin' | 'createaccount' | 'forgotpassword' | 'dashboard' | 'addmoney' | 'paymentmethods' | 'transactions' | 'profile';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    // Force stop loading after 6s in case Firebase hangs (e.g. unauthorized domain)
    const timeout = setTimeout(() => setAuthLoading(false), 6000);

    checkGoogleRedirectResult().catch(() => {});

    const unsubscribe = onAuthChange((user) => {
      clearTimeout(timeout);
      if (user) {
        createUserProfile(user.uid, user.email ?? '', user.displayName ?? '').catch(() => {});
        setIsAuthenticated(true);
        setCurrentPage('dashboard');
      } else {
        setIsAuthenticated(false);
      }
      setAuthLoading(false);
    });

    return () => {
      clearTimeout(timeout);
      unsubscribe();
    };
  }, []);

  const handleSignIn = () => {
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleSignOut = async () => {
    await signOutUser();
    setIsAuthenticated(false);
    setCurrentPage('landing');
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex flex-col items-center justify-center gap-5">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg">
            <svg className="w-9 h-9 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <span className="text-2xl font-bold text-white tracking-widest">JCASH</span>
        </div>
        <div className="flex items-center gap-2 text-blue-200 text-sm">
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
          <span>Loading your wallet…</span>
        </div>
      </div>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={setCurrentPage} />;
      case 'download':
        return <DownloadPage onNavigate={setCurrentPage} />;
      case 'signin':
        return <SignInPage onNavigate={setCurrentPage} onSignIn={handleSignIn} />;
      case 'createaccount':
        return <CreateAccountPage onNavigate={setCurrentPage} onSignIn={handleSignIn} />;
      case 'forgotpassword':
        return <ForgotPasswordPage onNavigate={setCurrentPage} />;
      case 'dashboard':
        return isAuthenticated ? <Dashboard onNavigate={setCurrentPage} onSignOut={handleSignOut} /> : <SignInPage onNavigate={setCurrentPage} onSignIn={handleSignIn} />;
      case 'addmoney':
        return isAuthenticated ? <AddMoneyPage onNavigate={setCurrentPage} /> : <SignInPage onNavigate={setCurrentPage} onSignIn={handleSignIn} />;
      case 'paymentmethods':
        return isAuthenticated ? <PaymentMethodsPage onNavigate={setCurrentPage} /> : <SignInPage onNavigate={setCurrentPage} onSignIn={handleSignIn} />;
      case 'transactions':
        return isAuthenticated ? <TransactionHistoryPage onNavigate={setCurrentPage} /> : <SignInPage onNavigate={setCurrentPage} onSignIn={handleSignIn} />;
      case 'profile':
        return isAuthenticated ? <ProfilePage onNavigate={setCurrentPage} onSignOut={handleSignOut} /> : <SignInPage onNavigate={setCurrentPage} onSignIn={handleSignIn} />;
      default:
        return <LandingPage onNavigate={setCurrentPage} />;
    }
  };

  return <div className="min-h-screen bg-white">{renderPage()}</div>;
}
