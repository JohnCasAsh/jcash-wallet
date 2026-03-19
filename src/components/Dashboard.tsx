import { Page } from '../App';
import { DollarSign, Plus, Send, CreditCard, Users, Receipt, User, LogOut, Menu, X, Bell, Settings, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface DashboardProps {
  onNavigate: (page: Page) => void;
  onSignOut: () => void;
}

export function Dashboard({ onNavigate, onSignOut }: DashboardProps) {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const quickActions = [
    { icon: Plus, label: 'Add Money', color: 'bg-blue-100 text-blue-600', action: () => onNavigate('addmoney') },
    { icon: Send, label: 'Send', color: 'bg-green-100 text-green-600', action: () => {} },
    { icon: CreditCard, label: 'Cards', color: 'bg-purple-100 text-purple-600', action: () => onNavigate('paymentmethods') },
    { icon: Users, label: 'Contacts', color: 'bg-orange-100 text-orange-600', action: () => {} },
  ];

  const recentTransactions = [
    {
      id: 1,
      type: 'received',
      name: 'John Doe',
      description: 'Payment received',
      amount: 2500,
      date: 'Today, 2:30 PM',
      icon: '👤',
    },
    {
      id: 2,
      type: 'sent',
      name: 'Jane Smith',
      description: 'Money sent',
      amount: -1200,
      date: 'Today, 11:15 AM',
      icon: '👤',
    },
    {
      id: 3,
      type: 'received',
      name: 'GCash Top Up',
      description: 'Added money',
      amount: 5000,
      date: 'Yesterday, 4:45 PM',
      icon: '💰',
    },
    {
      id: 4,
      type: 'sent',
      name: 'Electric Bill',
      description: 'Bill payment',
      amount: -3500,
      date: 'Feb 2, 2026',
      icon: '⚡',
    },
    {
      id: 5,
      type: 'received',
      name: 'Maria Garcia',
      description: 'Payment received',
      amount: 800,
      date: 'Feb 1, 2026',
      icon: '👤',
    },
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

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <button
                onClick={() => onNavigate('dashboard')}
                className="text-blue-600 font-semibold"
              >
                Dashboard
              </button>
              <button
                onClick={() => onNavigate('transactions')}
                className="text-gray-600 hover:text-gray-900"
              >
                Transactions
              </button>
              <button
                onClick={() => onNavigate('paymentmethods')}
                className="text-gray-600 hover:text-gray-900"
              >
                Payment Methods
              </button>
            </nav>

            {/* Right Side */}
            <div className="flex items-center gap-4">
              <button className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
              </button>
              <button
                onClick={() => onNavigate('profile')}
                className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center hover:opacity-90 transition-opacity"
              >
                <User className="w-5 h-5 text-white" />
              </button>
              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="md:hidden w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center"
              >
                {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <nav className="px-6 py-4 space-y-2">
              <button
                onClick={() => {
                  onNavigate('dashboard');
                  setShowMobileMenu(false);
                }}
                className="block w-full text-left px-4 py-2 text-blue-600 bg-blue-50 rounded-lg font-semibold"
              >
                Dashboard
              </button>
              <button
                onClick={() => {
                  onNavigate('transactions');
                  setShowMobileMenu(false);
                }}
                className="block w-full text-left px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"
              >
                Transactions
              </button>
              <button
                onClick={() => {
                  onNavigate('paymentmethods');
                  setShowMobileMenu(false);
                }}
                className="block w-full text-left px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"
              >
                Payment Methods
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back!</h1>
          <p className="text-gray-600">Here's your financial overview</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Balance Card */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl p-8 text-white shadow-xl">
              <div className="flex items-start justify-between mb-8">
                <div>
                  <div className="text-sm opacity-90 mb-2">Total Balance</div>
                  <div className="text-5xl font-bold">₱76.00</div>
                </div>
                <button className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center transition-colors">
                  <Settings className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => onNavigate('addmoney')}
                  className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-6 py-4 rounded-2xl transition-colors flex items-center justify-center gap-2 font-semibold"
                >
                  <Plus className="w-5 h-5" />
                  Add Money
                </button>
                <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-6 py-4 rounded-2xl transition-colors flex items-center justify-center gap-2 font-semibold">
                  <Send className="w-5 h-5" />
                  Send
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {quickActions.map((action, index) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={index}
                      onClick={action.action}
                      className="flex flex-col items-center gap-3 p-4 hover:bg-gray-50 rounded-2xl transition-colors"
                    >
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
                <button
                  onClick={() => onNavigate('transactions')}
                  className="text-blue-600 hover:text-blue-700 font-semibold text-sm flex items-center gap-1"
                >
                  View All
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-2xl transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-xl">
                        {transaction.icon}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{transaction.name}</div>
                        <div className="text-sm text-gray-500">{transaction.description}</div>
                        <div className="text-xs text-gray-400 mt-1">{transaction.date}</div>
                      </div>
                    </div>
                    <div className={`font-bold text-lg ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {transaction.amount > 0 ? '+' : ''}₱{Math.abs(transaction.amount).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Stats & Info */}
          <div className="space-y-6">
            {/* Monthly Summary */}
            <div className="bg-white rounded-3xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-6">This Month</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Income</span>
                    <span className="font-bold text-green-600">₱8,300</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 rounded-full" style={{ width: '70%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Expenses</span>
                    <span className="font-bold text-red-600">₱4,700</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500 rounded-full" style={{ width: '40%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-white rounded-3xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-gray-900">Payment Methods</h3>
                <button
                  onClick={() => onNavigate('paymentmethods')}
                  className="text-blue-600 hover:text-blue-700 text-sm font-semibold"
                >
                  Manage
                </button>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-sm text-gray-900">GCash</div>
                    <div className="text-xs text-gray-500">Connected</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-sm text-gray-900">Maya</div>
                    <div className="text-xs text-gray-500">Connected</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-6 text-white">
              <h3 className="font-bold mb-4">Need Help?</h3>
              <p className="text-sm opacity-90 mb-4">
                Our support team is available 24/7 to assist you
              </p>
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
