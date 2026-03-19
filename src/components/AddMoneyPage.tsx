import { Page } from '../App';
import { DollarSign, ArrowLeft, User, Bell } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';
import { QRPHLogo, PayPalLogo, BitcoinLogo } from './PaymentLogos';

interface AddMoneyPageProps {
  onNavigate: (page: Page) => void;
}

export function AddMoneyPage({ onNavigate }: AddMoneyPageProps) {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(2000);
  const [customAmount, setCustomAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState<string | null>('qrph');

  const quickAmounts = [100, 500, 1000, 2000, 5000, 10000];

  const paymentMethods = [
    {
      id: 'qrph',
      name: 'QR PH',
      logo: QRPHLogo,
      description: 'InstaPay & PESONet QR Payment',
    },
    {
      id: 'paypal',
      name: 'PayPal',
      logo: PayPalLogo,
      description: 'Pay with your PayPal account',
    },
    {
      id: 'bitcoin',
      name: 'Bitcoin',
      logo: BitcoinLogo,
      description: 'Pay with cryptocurrency',
    },
  ];

  const handleProceed = () => {
    const amount = selectedAmount || customAmount;
    if (selectedMethod && amount) {
      const methodName = paymentMethods.find(m => m.id === selectedMethod)?.name;
      alert(`Processing payment of ₱${amount} via ${methodName}`);
    }
  };

  const finalAmount = selectedAmount || parseFloat(customAmount) || 0;

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      {/* Header */}
      <motion.header 
        className="bg-white border-b border-gray-200"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.button
                onClick={() => onNavigate('dashboard')}
                className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </motion.button>
              <div>
                <h1 className="text-lg sm:text-xl font-bold text-gray-900">Add Money</h1>
                <p className="text-xs sm:text-sm text-gray-500">Top up your JCASH wallet</p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <motion.button 
                className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Bell className="w-5 h-5 text-gray-600" />
              </motion.button>
              <motion.button
                onClick={() => onNavigate('profile')}
                className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <User className="w-5 h-5 text-white" />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left Column - Amount Selection & Payment Method */}
          <div className="lg:col-span-7 space-y-6">
            {/* Current Balance Card */}
            <motion.div 
              className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.div
                className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <div className="relative z-10">
                <div className="text-sm opacity-90 mb-2">Current Balance</div>
                <motion.div 
                  className="text-3xl sm:text-4xl font-bold"
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  ₱76.00
                </motion.div>
              </div>
            </motion.div>

            {/* Select Amount Section */}
            <motion.div 
              className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Select Amount</h2>
              
              {/* Quick Amount Buttons */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4 sm:mb-6">
                {quickAmounts.map((amount, index) => (
                  <motion.button
                    key={amount}
                    onClick={() => {
                      setSelectedAmount(amount);
                      setCustomAmount('');
                    }}
                    className={`py-3 sm:py-4 rounded-xl font-semibold text-sm sm:text-base transition-all ${
                      selectedAmount === amount
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                    }`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    ₱{amount.toLocaleString()}
                  </motion.button>
                ))}
              </div>

              {/* Custom Amount Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Or enter custom amount
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold text-base sm:text-lg">
                    ₱
                  </span>
                  <input
                    type="number"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setSelectedAmount(null);
                    }}
                    className="w-full pl-9 sm:pl-10 pr-4 py-3 sm:py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base sm:text-lg"
                    placeholder="0.00"
                  />
                </div>
              </div>
            </motion.div>

            {/* Payment Method Section */}
            <motion.div 
              className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Payment Method</h2>
              
              {/* Payment Methods List */}
              <div className="space-y-3">
                {paymentMethods.map((method, index) => {
                  const LogoComponent = method.logo;
                  return (
                    <motion.button
                      key={method.id}
                      onClick={() => setSelectedMethod(method.id)}
                      className={`w-full flex items-center gap-3 sm:gap-4 p-4 sm:p-5 rounded-xl sm:rounded-2xl transition-all ${
                        selectedMethod === method.id
                          ? 'bg-blue-50 border-2 border-blue-600 shadow-md'
                          : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                      }`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      whileHover={{ scale: 1.01, x: 5 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <motion.div 
                        className="w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0 rounded-xl overflow-hidden bg-white shadow-sm"
                        whileHover={{ rotate: [0, -5, 5, 0] }}
                        transition={{ duration: 0.3 }}
                      >
                        <LogoComponent className="w-full h-full" />
                      </motion.div>
                      <div className="flex-1 text-left">
                        <div className="font-bold text-gray-900 text-base sm:text-lg">{method.name}</div>
                        <div className="text-xs sm:text-sm text-gray-500">{method.description}</div>
                      </div>
                      <motion.div 
                        className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          selectedMethod === method.id
                            ? 'border-blue-600 bg-blue-600'
                            : 'border-gray-300'
                        }`}
                        animate={selectedMethod === method.id ? { scale: [1, 1.2, 1] } : {}}
                        transition={{ duration: 0.3 }}
                      >
                        {selectedMethod === method.id && (
                          <motion.svg 
                            className="w-3 h-3 sm:w-4 sm:h-4 text-white" 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.3 }}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </motion.svg>
                        )}
                      </motion.div>
                    </motion.button>
                  );
                })}
              </div>

              <motion.button
                onClick={() => onNavigate('paymentmethods')}
                className="w-full mt-4 py-3 sm:py-4 border-2 border-dashed border-gray-300 rounded-xl sm:rounded-2xl text-gray-600 hover:border-blue-600 hover:text-blue-600 hover:bg-blue-50 transition-all font-semibold text-sm sm:text-base"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                + Add New Payment Method
              </motion.button>
            </motion.div>
          </div>

          {/* Right Column - Summary (Sidebar) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Transaction Summary Card */}
            <motion.div 
              className="bg-white rounded-2xl sm:rounded-3xl p-6 shadow-sm"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="font-bold text-gray-900 mb-6 text-lg">Summary</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Amount</span>
                  <motion.span 
                    className="font-bold text-gray-900 text-lg"
                    key={finalAmount}
                    initial={{ scale: 1.2, color: "#3B82F6" }}
                    animate={{ scale: 1, color: "#111827" }}
                  >
                    ₱{finalAmount.toLocaleString()}
                  </motion.span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Fee</span>
                  <span className="font-bold text-green-600">Free</span>
                </div>
                <div className="h-px bg-gray-200"></div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-900">Total</span>
                  <motion.span 
                    className="font-bold text-2xl text-gray-900"
                    key={`total-${finalAmount}`}
                    initial={{ scale: 1.2 }}
                    animate={{ scale: 1 }}
                  >
                    ₱{finalAmount.toLocaleString()}
                  </motion.span>
                </div>
              </div>

              <motion.button
                onClick={handleProceed}
                disabled={!selectedMethod || (!selectedAmount && !customAmount)}
                className={`w-full py-4 rounded-xl font-bold text-base transition-all ${
                  selectedMethod && (selectedAmount || customAmount)
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-xl shadow-lg'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
                whileHover={selectedMethod && (selectedAmount || customAmount) ? { scale: 1.02 } : {}}
                whileTap={selectedMethod && (selectedAmount || customAmount) ? { scale: 0.98 } : {}}
              >
                Proceed to Payment
              </motion.button>
            </motion.div>

            {/* Instant Top-up Info Card */}
            <motion.div 
              className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl sm:rounded-3xl p-6 text-white relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <motion.div
                className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl"
                animate={{ 
                  scale: [1, 1.3, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{ duration: 10, repeat: Infinity }}
              />
              <div className="relative z-10">
                <div className="text-3xl mb-3">⚡</div>
                <h3 className="font-bold mb-2">Instant Top-up</h3>
                <p className="text-sm opacity-90">
                  Your money will be available in your wallet immediately after successful payment
                </p>
              </div>
            </motion.div>

            {/* Security Badge */}
            <motion.div 
              className="bg-blue-50 rounded-2xl p-5 text-center"
              animate={{ 
                boxShadow: [
                  "0 0 0 0 rgba(59, 130, 246, 0)",
                  "0 0 0 8px rgba(59, 130, 246, 0.1)",
                  "0 0 0 0 rgba(59, 130, 246, 0)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="text-2xl mb-2">🔒</div>
              <p className="text-sm font-medium text-blue-900">
                Your payment is secure and encrypted
              </p>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
