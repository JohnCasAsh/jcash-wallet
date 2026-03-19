import { Page } from '../App';
import { DollarSign, ArrowLeft, User, Bell, CreditCard, Plus, MoreVertical, X } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';
import { QRPHLogo, BDOLogo, BPILogo, UnionBankLogo, MetrobankLogo, VisaLogo, MastercardLogo } from './PaymentLogos';

interface PaymentMethodsPageProps {
  onNavigate: (page: Page) => void;
}

export function PaymentMethodsPage({ onNavigate }: PaymentMethodsPageProps) {
  const [showAddCard, setShowAddCard] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');

  const connectedMethods = [
    {
      id: 1,
      name: 'QR PH',
      type: 'InstaPay/PESONet',
      number: 'Connected',
      logo: QRPHLogo,
      color: 'bg-blue-50',
    },
  ];

  const availableBanks = [
    {
      id: 1,
      name: 'BDO',
      fullName: 'Banco de Oro',
      logo: BDOLogo,
    },
    {
      id: 2,
      name: 'BPI',
      fullName: 'Bank of the Philippine Islands',
      logo: BPILogo,
    },
    {
      id: 3,
      name: 'UnionBank',
      fullName: 'Union Bank of the Philippines',
      logo: UnionBankLogo,
    },
    {
      id: 4,
      name: 'Metrobank',
      fullName: 'Metropolitan Bank & Trust Co.',
      logo: MetrobankLogo,
    },
  ];

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock add card - you can replace this with your actual card adding logic
    alert('Card added successfully!');
    setShowAddCard(false);
    setCardNumber('');
    setCardHolder('');
    setExpiryDate('');
    setCvv('');
  };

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
                <h1 className="text-xl font-bold text-gray-900">Payment Methods</h1>
                <p className="text-sm text-gray-500">Manage your payment options</p>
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
      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Connected Methods */}
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Connected Accounts</h2>
                <button
                  onClick={() => setShowAddCard(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-semibold text-sm flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add New
                </button>
              </div>

              <div className="space-y-4">
                {connectedMethods.map((method, index) => {
                  const LogoComponent = method.logo;
                  return (
                    <motion.div
                      key={method.id}
                      className="flex items-center justify-between p-5 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center gap-4">
                        <motion.div 
                          className={`w-16 h-16 rounded-xl overflow-hidden bg-white shadow-sm flex-shrink-0`}
                          whileHover={{ rotate: [0, -5, 5, 0] }}
                          transition={{ duration: 0.3 }}
                        >
                          <LogoComponent className="w-full h-full" />
                        </motion.div>
                        <div>
                          <div className="font-bold text-gray-900">{method.name}</div>
                          <div className="text-sm text-gray-500">{method.type}</div>
                          <div className="text-sm text-gray-600 mt-1">{method.number}</div>
                        </div>
                      </div>
                      <button className="w-10 h-10 hover:bg-gray-200 rounded-xl flex items-center justify-center transition-colors">
                        <MoreVertical className="w-5 h-5 text-gray-600" />
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Available Banks */}
            <motion.div 
              className="bg-white rounded-3xl p-8 shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-xl font-bold text-gray-900 mb-6">Connect Bank Account</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {availableBanks.map((bank, index) => {
                  const LogoComponent = bank.logo;
                  return (
                    <motion.button
                      key={bank.id}
                      className="flex items-center gap-4 p-5 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors text-left"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <motion.div 
                        className="w-14 h-14 rounded-xl overflow-hidden bg-white shadow-sm flex-shrink-0"
                        whileHover={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        <LogoComponent className="w-full h-full" />
                      </motion.div>
                      <div className="flex-1">
                        <div className="font-bold text-gray-900">{bank.name}</div>
                        <div className="text-xs text-gray-500">{bank.fullName}</div>
                      </div>
                      <Plus className="w-5 h-5 text-blue-600" />
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>

            {/* Cards Section */}
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Debit/Credit Cards</h2>
              
              <div className="mb-6">
                {/* Sample Card Display */}
                <div className="bg-gradient-to-br from-gray-900 to-gray-700 rounded-2xl p-6 text-white shadow-xl">
                  <div className="flex items-center justify-between mb-8">
                    <div className="text-sm opacity-80">JCASH Card</div>
                    <CreditCard className="w-8 h-8 opacity-80" />
                  </div>
                  <div className="mb-6">
                    <div className="text-sm opacity-80 mb-1">Card Number</div>
                    <div className="text-xl tracking-wider">•••• •••• •••• 4242</div>
                  </div>
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="text-xs opacity-80 mb-1">Card Holder</div>
                      <div className="font-semibold">JOHN DOE</div>
                    </div>
                    <div>
                      <div className="text-xs opacity-80 mb-1">Expires</div>
                      <div className="font-semibold">12/25</div>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowAddCard(true)}
                className="w-full py-4 border-2 border-dashed border-gray-300 rounded-2xl text-gray-600 hover:border-blue-600 hover:text-blue-600 transition-colors font-semibold"
              >
                + Add New Card
              </button>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Security Info */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl p-6 text-white">
              <div className="text-3xl mb-4">🔒</div>
              <h3 className="font-bold mb-3">Secure & Protected</h3>
              <p className="text-sm opacity-90">
                All your payment information is encrypted and stored securely
              </p>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-3xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4">Payment Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Connected Methods</span>
                  <span className="font-bold text-gray-900">2</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total Transactions</span>
                  <span className="font-bold text-gray-900">156</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">This Month</span>
                  <span className="font-bold text-gray-900">24</span>
                </div>
              </div>
            </div>

            {/* Help */}
            <div className="bg-white rounded-3xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-3">Need Help?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Having trouble with payment methods?
              </p>
              <button className="w-full py-3 bg-gray-100 text-gray-900 rounded-xl hover:bg-gray-200 transition-colors font-semibold text-sm">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Add Card Modal */}
      {showAddCard && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Add New Card</h2>
              <button
                onClick={() => setShowAddCard(false)}
                className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <form onSubmit={handleAddCard} className="space-y-4">
              <div>
                <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-2">
                  Card Number
                </label>
                <input
                  id="cardNumber"
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="1234 5678 9012 3456"
                  required
                />
              </div>

              <div>
                <label htmlFor="cardHolder" className="block text-sm font-medium text-gray-700 mb-2">
                  Card Holder Name
                </label>
                <input
                  id="cardHolder"
                  type="text"
                  value={cardHolder}
                  onChange={(e) => setCardHolder(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="JOHN DOE"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-2">
                    Expiry Date
                  </label>
                  <input
                    id="expiryDate"
                    type="text"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="MM/YY"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 mb-2">
                    CVV
                  </label>
                  <input
                    id="cvv"
                    type="text"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="123"
                    maxLength={4}
                    required
                  />
                </div>
              </div>

              <div className="flex items-start gap-2 pt-4">
                <input
                  type="checkbox"
                  id="saveCard"
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-1"
                  defaultChecked
                />
                <label htmlFor="saveCard" className="text-sm text-gray-600">
                  Save this card for future transactions
                </label>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddCard(false)}
                  className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-semibold"
                >
                  Add Card
                </button>
              </div>
            </form>

            <div className="mt-6 p-4 bg-blue-50 rounded-xl">
              <p className="text-xs text-blue-900">
                🔒 Your card details are encrypted and secure
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}