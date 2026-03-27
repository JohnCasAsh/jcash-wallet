import { Page } from '../App';
import { DollarSign, Plus, Send, CreditCard, Users, User, LogOut, Menu, X, Bell, ChevronRight, RefreshCw, ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';
import { auth } from '../lib/firebase';
import { fetchWallet, type WalletTransaction } from '../lib/api';

interface DashboardProps {
  onNavigate: (page: Page) => void;
  onSignOut: () => void;
}

function txIcon(type: string) {
  if (type === 'add_money' || type === 'receive') return <ArrowDownLeft className="w-5 h-5 text-green-600" />;
  return <ArrowUpRight className="w-5 h-5 text-red-500" />;
}

function txColor(type: string) {
  return type === 'add_money' || type === 'receive' ? 'text-green-600' : 'text-red-500';
}

function txSign(type: string) {
  return type === 'add_money' || type === 'receive' ? '+' : '-';
}

function formatDate(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const isToday = d.toDateString() === now.toDateString();
  if (isToday) return `Today, ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (d.toDateString() === yesterday.toDateString()) return `Yesterday`;
  return d.toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function Dashboard({ onNavigate, onSignOut }: DashboardProps) {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [balance, setBalance] = useState<number | null>(null);
  const [transactions, setTransactions] = useState<WalletTransaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const user = auth.currentUser;
  const displayName = user?.displayName || user?.email?.split('@')[0] || 'User';

  const loadWallet = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchWallet();
      setBalance(data.balance);
      setTransactions(data.transactions);
    } catch (err: unknown) {
      const msg = (err as Error).message || '';
      // If not linked yet, show zero balance gracefully
      if (msg.includes('No wallet found')) {
        setBalance(0);
        setTransactions([]);
      } else {
        setError(msg || 'Could not load wallet data');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadWallet(); }, [loadWallet]);

  // Compute monthly income/expenses from this month's transactions
  const now = new Date();
  const thisMonthTxns = transactions.filter(t => {
    const d = new Date(t.created_at);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });
  const monthIncome = thisMonthTxns.filter(t => t.type === 'add_money' || t.type === 'receive').reduce((s, t) => s + Math.abs(t.amount), 0);
  const monthExpenses = thisMonthTxns.filter(t => t.type === 'send' || t.type === 'pay_bill').reduce((s, t) => s + Math.abs(t.amount), 0);
  const maxMonth = Math.max(monthIncome, monthExpenses, 1);

  const quickActions = [
    { icon: Plus, label: 'Add Money', color: 'bg-blue-100 text-blue-600', action: () => onNavigate('addmoney') },
    { icon: Send, label: 'Send', color: 'bg-green-100 text-green-600', action: () => {} },
    { icon: CreditCard, label: 'Cards', color: 'bg-purple-100 text-purple-600', action: () => onNavigate('paymentmethods') },
    { icon: Users, label: 'Contacts', color: 'bg-orange-100 text-orange-600', action: () => {} },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl text-gray-900">JCASH</span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6">
              <button onClick={() => onNavigate('dashboard')} className="text-blue-600 font-semibold">Dashboard</button>
              <button onClick={() => onNavigate('transactions')} className="text-gray-600 hover:text-gray-900">Transactions</button>
              <button onClick={() => onNavigate('paymentmethods')} className="text-gray-600 hover:text-gray-900">Payment Methods</button>
            </nav>

            <div className="flex items-center gap-3">
              <button onClick={loadWallet} disabled={loading} className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-colors disabled:opacity-50">
                <RefreshCw className={`w-4 h-4 text-gray-600 ${loading ? 'animate-spin' : ''}`} />
              </button>
              <button className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
              </button>
              <button onClick={() => onNavigate('profile')} className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center hover:opacity-90 transition-opacity">
                <User className="w-5 h-5 text-white" />
              </button>
              <button onClick={onSignOut} className="hidden md:flex w-10 h-10 bg-red-50 rounded-xl items-center justify-center hover:bg-red-100 transition-colors">
                <LogOut className="w-4 h-4 text-red-500" />
              </button>
              <button onClick={() => setShowMobileMenu(!showMobileMenu)} className="md:hidden w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {showMobileMenu && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <nav className="px-6 py-4 space-y-2">
              {[['dashboard', 'Dashboard'], ['transactions', 'Transactions'], ['paymentmethods', 'Payment Methods']].map(([page, label]) => (
                <button key={page} onClick={() => { onNavigate(page as Page); setShowMobileMenu(false); }}
                  className={`block w-full text-left px-4 py-2 rounded-lg ${page === 'dashboard' ? 'text-blue-600 bg-blue-50 font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}>
                  {label}
                </button>
              ))}
              <button onClick={onSignOut} className="block w-full text-left px-4 py-2 text-red-500 hover:bg-red-50 rounded-lg">Sign Out</button>
            </nav>
          </div>
        )}
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Welcome back, {displayName}!</h1>
          <p className="text-gray-500 text-sm">{user?.email}</p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-2xl px-5 py-4 text-red-600 text-sm flex items-center justify-between">
            <span>{error}</span>
            <button onClick={loadWallet} className="text-red-700 font-semibold underline text-xs">Retry</button>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Balance Card */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl p-8 text-white shadow-xl">
              <div className="flex items-start justify-between mb-8">
                <div>
                  <div className="text-sm opacity-80 mb-2">Total Balance</div>
                  {loading ? (
                    <div className="h-12 w-40 bg-white/20 rounded-xl animate-pulse" />
                  ) : (
                    <div className="text-5xl font-bold">
                      ₱{(balance ?? 0).toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => onNavigate('addmoney')}
                  className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-6 py-4 rounded-2xl transition-colors flex items-center justify-center gap-2 font-semibold">
                  <Plus className="w-5 h-5" /> Add Money
                </button>
                <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-6 py-4 rounded-2xl transition-colors flex items-center justify-center gap-2 font-semibold">
                  <Send className="w-5 h-5" /> Send
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {quickActions.map((action, i) => {
                  const Icon = action.icon;
                  return (
                    <button key={i} onClick={action.action}
                      className="flex flex-col items-center gap-3 p-4 hover:bg-gray-50 rounded-2xl transition-colors">
                      <div className={`w-14 h-14 ${action.color} rounded-2xl flex items-center justify-center`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{action.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Recent Transactions</h2>
                <button onClick={() => onNavigate('transactions')}
                  className="text-blue-600 hover:text-blue-700 font-semibold text-sm flex items-center gap-1">
                  View All <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {loading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex items-center gap-4 p-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-xl animate-pulse" />
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-gray-100 rounded animate-pulse w-40" />
                        <div className="h-3 bg-gray-100 rounded animate-pulse w-24" />
                      </div>
                      <div className="h-5 bg-gray-100 rounded animate-pulse w-16" />
                    </div>
                  ))}
                </div>
              ) : transactions.length === 0 ? (
                <div className="text-center py-10 text-gray-400">
                  <DollarSign className="w-10 h-10 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">No transactions yet</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {transactions.slice(0, 5).map((t) => (
                    <div key={t.id} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-2xl transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                          {txIcon(t.type)}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900 text-sm">{t.description}</div>
                          <div className="text-xs text-gray-400 mt-0.5">{formatDate(t.created_at)}</div>
                        </div>
                      </div>
                      <div className={`font-bold text-base ${txColor(t.type)}`}>
                        {txSign(t.type)}₱{Math.abs(t.amount).toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Monthly Summary */}
            <div className="bg-white rounded-3xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-6">This Month</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Income</span>
                    <span className="font-bold text-green-600">
                      ₱{monthIncome.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 rounded-full transition-all duration-500"
                      style={{ width: `${(monthIncome / maxMonth) * 100}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Expenses</span>
                    <span className="font-bold text-red-600">
                      ₱{monthExpenses.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500 rounded-full transition-all duration-500"
                      style={{ width: `${(monthExpenses / maxMonth) * 100}%` }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-white rounded-3xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-gray-900">Payment Methods</h3>
                <button onClick={() => onNavigate('paymentmethods')} className="text-blue-600 hover:text-blue-700 text-sm font-semibold">Manage</button>
              </div>
              <div className="space-y-3">
                {[{ label: 'GCash', color: 'bg-blue-100 text-blue-600' }, { label: 'Maya', color: 'bg-purple-100 text-purple-600' }].map(m => (
                  <div key={m.label} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <div className={`w-10 h-10 ${m.color} rounded-lg flex items-center justify-center`}>
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-sm text-gray-900">{m.label}</div>
                      <div className="text-xs text-gray-500">Connected</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Help */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-6 text-white">
              <h3 className="font-bold mb-2">Need Help?</h3>
              <p className="text-sm opacity-80 mb-4">Support team available 24/7</p>
              <button className="w-full py-3 bg-white text-gray-900 rounded-xl hover:bg-gray-100 transition-colors font-semibold text-sm">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
