import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { DownloadPage } from './components/DownloadPage';
import { SignInPage } from './components/SignInPage';
import { CreateAccountPage } from './components/CreateAccountPage';
import { Dashboard } from './components/Dashboard';
import { AddMoneyPage } from './components/AddMoneyPage';
import { PaymentMethodsPage } from './components/PaymentMethodsPage';
import { TransactionHistoryPage } from './components/TransactionHistoryPage';
import { ProfilePage } from './components/ProfilePage';

export type Page = 'landing' | 'download' | 'signin' | 'createaccount' | 'dashboard' | 'addmoney' | 'paymentmethods' | 'transactions' | 'profile';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleSignIn = () => {
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
    setCurrentPage('landing');
  };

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
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} onSignOut={handleSignOut} />;
      case 'addmoney':
        return <AddMoneyPage onNavigate={setCurrentPage} />;
      case 'paymentmethods':
        return <PaymentMethodsPage onNavigate={setCurrentPage} />;
      case 'transactions':
        return <TransactionHistoryPage onNavigate={setCurrentPage} />;
      case 'profile':
        return <ProfilePage onNavigate={setCurrentPage} onSignOut={handleSignOut} />;
      default:
        return <LandingPage onNavigate={setCurrentPage} />;
    }
  };

  return <div className="min-h-screen bg-white">{renderPage()}</div>;
}
