import { Page } from '../App';
import { DollarSign, ArrowLeft, User, Bell, Mail, Phone, MapPin, Shield, CreditCard, Settings, LogOut, Camera, ChevronRight, Edit } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';

interface ProfilePageProps {
  onNavigate: (page: Page) => void;
  onSignOut: () => void;
}

export function ProfilePage({ onNavigate, onSignOut }: ProfilePageProps) {
  const [isEditMode, setIsEditMode] = useState(false);
  const [fullName, setFullName] = useState('Juan Dela Cruz');
  const [email, setEmail] = useState('juan.delacruz@email.com');
  const [phone, setPhone] = useState('+63 912 345 6789');
  const [address, setAddress] = useState('Manila, Philippines');

  const handleSaveProfile = () => {
    // Mock save - you can replace this with your actual save logic
    setIsEditMode(false);
    alert('Profile updated successfully!');
  };

  const settingsOptions = [
    {
      icon: Shield,
      label: 'Security & Privacy',
      description: 'Manage your security settings',
      action: () => {},
    },
    {
      icon: Bell,
      label: 'Notifications',
      description: 'Configure notification preferences',
      action: () => {},
    },
    {
      icon: CreditCard,
      label: 'Payment Methods',
      description: 'Manage your payment options',
      action: () => onNavigate('paymentmethods'),
    },
    {
      icon: Settings,
      label: 'App Settings',
      description: 'General app configurations',
      action: () => {},
    },
  ];

  const accountStats = [
    { label: 'Account Age', value: '2 years' },
    { label: 'Verified', value: 'Yes', color: 'text-white' },
    { label: 'Total Transactions', value: '156' },
    { label: 'Member Since', value: 'Jan 2024' },
  ];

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
            <div className="flex items-center gap-3 sm:gap-4">
              <motion.button
                onClick={() => onNavigate('dashboard')}
                className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </motion.button>
              <div>
                <h1 className="text-lg sm:text-xl font-bold text-gray-900">Profile</h1>
                <p className="text-xs sm:text-sm text-gray-500">Manage your account</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <motion.button 
                className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Bell className="w-5 h-5 text-gray-600" />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Left Column - Profile Info */}
          <div className="flex-1 lg:max-w-3xl space-y-6">
            {/* Profile Header Card */}
            <motion.div 
              className="bg-white rounded-2xl sm:rounded-3xl shadow-sm overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {/* Cover Image */}
              <div className="h-32 bg-gradient-to-br from-blue-600 to-indigo-600 relative">
                <motion.button 
                  className="absolute top-4 right-4 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Camera className="w-5 h-5 text-white" />
                </motion.button>
              </div>

              {/* Profile Info */}
              <div className="px-6 sm:px-8 pb-6 sm:pb-8">
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-end -mt-16 mb-6">
                  <div className="relative">
                    <motion.div 
                      className="w-28 h-28 sm:w-32 sm:h-32 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl sm:rounded-3xl flex items-center justify-center border-4 border-white shadow-xl"
                      whileHover={{ scale: 1.05, rotate: 2 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <User className="w-14 h-14 sm:w-16 sm:h-16 text-white" />
                    </motion.div>
                    <motion.button 
                      className="absolute bottom-0 right-0 w-9 h-9 sm:w-10 sm:h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg hover:bg-blue-700 transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Camera className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </motion.button>
                  </div>

                  <div className="flex-1 w-full">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2">
                      <h2 className="text-xl sm:text-2xl font-bold text-gray-900">{fullName}</h2>
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs sm:text-sm font-semibold w-fit">
                        Verified
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-gray-600 mb-4">JCASH Premium Member</p>
                    <motion.button
                      onClick={() => setIsEditMode(!isEditMode)}
                      className="px-5 sm:px-6 py-2 sm:py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-semibold flex items-center gap-2 text-sm sm:text-base"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Edit className="w-4 h-4" />
                      {isEditMode ? 'Cancel Edit' : 'Edit Profile'}
                    </motion.button>
                  </div>
                </div>

                {/* Personal Information */}
                <div className="space-y-4">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4">Personal Information</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-600 mb-2">
                        Full Name
                      </label>
                      {isEditMode ? (
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                        />
                      ) : (
                        <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 bg-gray-50 rounded-xl">
                          <User className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 flex-shrink-0" />
                          <span className="text-gray-900 text-sm sm:text-base truncate">{fullName}</span>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-600 mb-2">
                        Email Address
                      </label>
                      {isEditMode ? (
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                        />
                      ) : (
                        <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 bg-gray-50 rounded-xl">
                          <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 flex-shrink-0" />
                          <span className="text-gray-900 text-sm sm:text-base truncate">{email}</span>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-600 mb-2">
                        Phone Number
                      </label>
                      {isEditMode ? (
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                        />
                      ) : (
                        <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 bg-gray-50 rounded-xl">
                          <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 flex-shrink-0" />
                          <span className="text-gray-900 text-sm sm:text-base">{phone}</span>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-600 mb-2">
                        Address
                      </label>
                      {isEditMode ? (
                        <input
                          type="text"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                        />
                      ) : (
                        <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 bg-gray-50 rounded-xl">
                          <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 flex-shrink-0" />
                          <span className="text-gray-900 text-sm sm:text-base">{address}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {isEditMode && (
                    <motion.div 
                      className="flex gap-3 pt-4"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <button
                        onClick={() => setIsEditMode(false)}
                        className="flex-1 py-2.5 sm:py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-semibold text-sm sm:text-base"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleSaveProfile}
                        className="flex-1 py-2.5 sm:py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-semibold text-sm sm:text-base"
                      >
                        Save Changes
                      </button>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Settings Options */}
            <motion.div 
              className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4 sm:mb-6">Settings</h3>
              <div className="space-y-3">
                {settingsOptions.map((option, index) => {
                  const Icon = option.icon;
                  return (
                    <motion.button
                      key={index}
                      onClick={option.action}
                      className="w-full flex items-center gap-3 sm:gap-4 p-4 sm:p-5 bg-gray-50 rounded-xl sm:rounded-2xl hover:bg-gray-100 transition-colors text-left group"
                      whileHover={{ scale: 1.01, x: 5 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <div className="w-11 h-11 sm:w-12 sm:h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-gray-900 text-sm sm:text-base">{option.label}</div>
                        <div className="text-xs sm:text-sm text-gray-500 truncate">{option.description}</div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors flex-shrink-0" />
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>

            {/* Danger Zone */}
            <motion.div 
              className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-sm border-2 border-red-100"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-base sm:text-lg font-bold text-red-600 mb-4">Danger Zone</h3>
              <div className="space-y-3">
                <motion.button
                  onClick={onSignOut}
                  className="w-full flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors font-semibold text-sm sm:text-base"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
                  Sign Out
                </motion.button>
                <motion.button 
                  className="w-full px-5 sm:px-6 py-2.5 sm:py-3 border-2 border-red-200 text-red-600 rounded-xl hover:bg-red-50 transition-colors font-semibold text-sm sm:text-base"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  Delete Account
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="w-full lg:w-96 flex-shrink-0 space-y-6">
            {/* Account Stats */}
            <motion.div 
              className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl sm:rounded-3xl p-6 text-white shadow-xl relative overflow-hidden"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <motion.div
                className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 90, 0],
                }}
                transition={{ duration: 8, repeat: Infinity }}
              />
              <div className="relative z-10">
                <h3 className="text-base sm:text-lg font-bold mb-4 sm:mb-6">Account Overview</h3>
                <div className="space-y-3 sm:space-y-4">
                  {accountStats.map((stat, index) => (
                    <motion.div 
                      key={index} 
                      className="flex items-center justify-between"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + index * 0.1 }}
                    >
                      <span className="text-xs sm:text-sm opacity-90">{stat.label}</span>
                      <span className={`font-bold text-sm sm:text-base ${stat.color || ''}`}>{stat.value}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div 
              className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <motion.button
                  onClick={() => onNavigate('transactions')}
                  className="w-full px-4 py-2.5 sm:py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-semibold text-xs sm:text-sm"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  View Transactions
                </motion.button>
                <motion.button
                  onClick={() => onNavigate('addmoney')}
                  className="w-full px-4 py-2.5 sm:py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-semibold text-xs sm:text-sm"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Add Money
                </motion.button>
                <motion.button
                  onClick={() => onNavigate('paymentmethods')}
                  className="w-full px-4 py-2.5 sm:py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-semibold text-xs sm:text-sm"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Payment Methods
                </motion.button>
              </div>
            </motion.div>

            {/* Verification Status */}
            <motion.div 
              className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4">Verification</h3>
              <div className="space-y-3">
                {['Email', 'Phone', 'Identity'].map((item, index) => (
                  <motion.div 
                    key={item}
                    className="flex items-center justify-between p-3 bg-green-50 rounded-xl"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-xs sm:text-sm font-semibold text-green-700">{item}</span>
                    </div>
                    <span className="text-xs text-green-600">Verified</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Help & Support */}
            <motion.div 
              className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl sm:rounded-3xl p-5 sm:p-6 text-white relative overflow-hidden"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <motion.div
                className="absolute -left-10 -bottom-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"
                animate={{ 
                  scale: [1, 1.4, 1],
                }}
                transition={{ duration: 6, repeat: Infinity }}
              />
              <div className="relative z-10">
                <h3 className="text-base sm:text-lg font-bold mb-2 sm:mb-3">Need Help?</h3>
                <p className="text-xs sm:text-sm opacity-90 mb-4">
                  Our support team is available 24/7
                </p>
                <motion.button 
                  className="w-full py-2.5 sm:py-3 bg-white text-gray-900 rounded-xl hover:bg-gray-100 transition-colors font-semibold text-xs sm:text-sm"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Contact Support
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
