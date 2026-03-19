import { Page } from '../App';
import { DollarSign, ArrowLeft, User, Bell, Search, Filter, Download, ChevronRight, Calendar } from 'lucide-react';
import { useState } from 'react';

interface TransactionHistoryPageProps {
  onNavigate: (page: Page) => void;
}

type TransactionType = 'all' | 'received' | 'sent' | 'topup';

export function TransactionHistoryPage({ onNavigate }: TransactionHistoryPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<TransactionType>('all');

  const transactions = [
    {
      id: 1,
      type: 'received',
      name: 'John Doe',
      description: 'Payment received',
      amount: 2500,
      date: 'Feb 4, 2026',
      time: '2:30 PM',
      status: 'completed',
      icon: '👤',
      reference: 'REF001234567',
    },
    {
      id: 2,
      type: 'sent',
      name: 'Jane Smith',
      description: 'Money sent',
      amount: -1200,
      date: 'Feb 4, 2026',
      time: '11:15 AM',
      status: 'completed',
      icon: '👤',
      reference: 'REF001234568',
    },
    {
      id: 3,
      type: 'topup',
      name: 'GCash Top Up',
      description: 'Added money',
      amount: 5000,
      date: 'Feb 3, 2026',
      time: '4:45 PM',
      status: 'completed',
      icon: '💰',
      reference: 'REF001234569',
    },
    {
      id: 4,
      type: 'sent',
      name: 'Electric Bill',
      description: 'Bill payment',
      amount: -3500,
      date: 'Feb 2, 2026',
      time: '10:20 AM',
      status: 'completed',
      icon: '⚡',
      reference: 'REF001234570',
    },
    {
      id: 5,
      type: 'received',
      name: 'Maria Garcia',
      description: 'Payment received',
      amount: 800,
      date: 'Feb 1, 2026',
      time: '3:15 PM',
      status: 'completed',
      icon: '👤',
      reference: 'REF001234571',
    },
    {
      id: 6,
      type: 'sent',
      name: 'Water Bill',
      description: 'Bill payment',
      amount: -1500,
      date: 'Jan 31, 2026',
      time: '9:00 AM',
      status: 'completed',
      icon: '💧',
      reference: 'REF001234572',
    },
    {
      id: 7,
      type: 'received',
      name: 'Robert Chen',
      description: 'Payment received',
      amount: 4200,
      date: 'Jan 30, 2026',
      time: '1:45 PM',
      status: 'completed',
      icon: '👤',
      reference: 'REF001234573',
    },
    {
      id: 8,
      type: 'topup',
      name: 'PayPal Top Up',
      description: 'Added money',
      amount: 10000,
      date: 'Jan 29, 2026',
      time: '11:30 AM',
      status: 'completed',
      icon: '💳',
      reference: 'REF001234574',
    },
  ];

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch = transaction.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         transaction.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === 'all' || transaction.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const totalIncome = transactions
    .filter(t => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.amount < 0)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => onNavigate('dashboard')}
                className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Transaction History</h1>
                <p className="text-sm text-gray-500">View all your transactions</p>
              </div>
            </div>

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
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Left Column - Filters & Stats */}
          <div className="lg:col-span-1 space-y-6">
            {/* Summary Cards */}
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-3xl p-6 text-white shadow-lg">
              <div className="text-sm opacity-90 mb-2">Total Income</div>
              <div className="text-3xl font-bold">₱{totalIncome.toLocaleString()}</div>
            </div>

            <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-3xl p-6 text-white shadow-lg">
              <div className="text-sm opacity-90 mb-2">Total Expenses</div>
              <div className="text-3xl font-bold">₱{totalExpenses.toLocaleString()}</div>
            </div>

            {/* Filter Options */}
            <div className="bg-white rounded-3xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4">Filter by Type</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setFilterType('all')}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-colors ${
                    filterType === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All Transactions
                </button>
                <button
                  onClick={() => setFilterType('received')}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-colors ${
                    filterType === 'received'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Received
                </button>
                <button
                  onClick={() => setFilterType('sent')}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-colors ${
                    filterType === 'sent'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Sent
                </button>
                <button
                  onClick={() => setFilterType('topup')}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-colors ${
                    filterType === 'topup'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Top Up
                </button>
              </div>
            </div>

            {/* Export */}
            <div className="bg-white rounded-3xl p-6 shadow-sm">
              <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors font-semibold">
                <Download className="w-5 h-5" />
                Export CSV
              </button>
            </div>
          </div>

          {/* Right Column - Transactions List */}
          <div className="lg:col-span-3 space-y-6">
            {/* Search & Filter Bar */}
            <div className="bg-white rounded-3xl p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Search transactions..."
                  />
                </div>
                <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-semibold flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Date Range
                </button>
              </div>
            </div>

            {/* Transactions List */}
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  {filteredTransactions.length} Transactions
                </h2>
                <button className="text-blue-600 hover:text-blue-700 font-semibold text-sm flex items-center gap-1">
                  <Filter className="w-4 h-4" />
                  More Filters
                </button>
              </div>

              {filteredTransactions.length > 0 ? (
                <div className="space-y-3">
                  {filteredTransactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between p-5 hover:bg-gray-50 rounded-2xl transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-4 flex-1">
                        <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center text-2xl">
                          {transaction.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-gray-900">{transaction.name}</span>
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              transaction.status === 'completed'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-yellow-100 text-yellow-700'
                            }`}>
                              {transaction.status}
                            </span>
                          </div>
                          <div className="text-sm text-gray-500">{transaction.description}</div>
                          <div className="text-xs text-gray-400 mt-1">
                            {transaction.date} • {transaction.time} • {transaction.reference}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className={`font-bold text-xl ${
                            transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {transaction.amount > 0 ? '+' : ''}₱{Math.abs(transaction.amount).toLocaleString()}
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">No transactions found</h3>
                  <p className="text-gray-600">Try adjusting your search or filters</p>
                </div>
              )}

              {/* Pagination */}
              {filteredTransactions.length > 0 && (
                <div className="flex items-center justify-center gap-2 mt-8 pt-6 border-t border-gray-200">
                  <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-semibold">
                    Previous
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold">
                    1
                  </button>
                  <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-semibold">
                    2
                  </button>
                  <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-semibold">
                    3
                  </button>
                  <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-semibold">
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
