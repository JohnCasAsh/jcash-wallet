import { Page } from '../App';
import { DollarSign, Smartphone, ArrowLeft, Apple, Download } from 'lucide-react';

interface DownloadPageProps {
  onNavigate: (page: Page) => void;
}

export function DownloadPage({ onNavigate }: DownloadPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
            <DollarSign className="w-6 h-6 text-white" />
          </div>
          <span className="font-bold text-xl text-gray-900">JCASH</span>
        </div>
        <button
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </button>
      </header>

      {/* Download Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Get the <span className="text-blue-600">JCASH</span> app
            </h1>
            <p className="text-xl text-gray-600 mb-12">
              Download our mobile app and manage your finances on the go. Available for iOS and Android devices.
            </p>

            {/* Download Buttons */}
            <div className="space-y-4 mb-12">
              <button className="w-full md:w-auto flex items-center gap-4 px-8 py-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors">
                <Apple className="w-8 h-8" />
                <div className="text-left">
                  <div className="text-xs">Download on the</div>
                  <div className="text-xl font-semibold">App Store</div>
                </div>
              </button>
              <button className="w-full md:w-auto flex items-center gap-4 px-8 py-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors">
                <Download className="w-8 h-8" />
                <div className="text-left">
                  <div className="text-xs">GET IT ON</div>
                  <div className="text-xl font-semibold">Google Play</div>
                </div>
              </button>
            </div>

            {/* Features List */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Instant notifications</h3>
                  <p className="text-gray-600">Get real-time alerts for all your transactions</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Biometric security</h3>
                  <p className="text-gray-600">Secure login with fingerprint or face recognition</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Offline mode</h3>
                  <p className="text-gray-600">View your balance and transaction history offline</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            {/* Phone Mockup */}
            <div className="relative mx-auto w-[280px] h-[560px]">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-[3rem] shadow-2xl p-3">
                <div className="bg-white rounded-[2.5rem] h-full overflow-hidden">
                  {/* Status Bar */}
                  <div className="bg-white px-6 py-3 flex items-center justify-between">
                    <span className="text-xs font-semibold">9:41</span>
                    <div className="flex items-center gap-1">
                      <div className="w-4 h-3 border border-gray-900 rounded-sm relative">
                        <div className="absolute inset-0.5 bg-gray-900 rounded-sm"></div>
                      </div>
                    </div>
                  </div>

                  {/* App Content */}
                  <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 h-full">
                    <div className="flex items-center gap-2 mb-8">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                        <DollarSign className="w-5 h-5 text-white" />
                      </div>
                      <span className="font-bold text-lg">JCASH</span>
                    </div>

                    <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-5 text-white mb-4">
                      <div className="text-xs opacity-90 mb-1">Total Balance</div>
                      <div className="text-2xl font-bold">₱76,450.00</div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <button className="bg-white p-4 rounded-xl shadow-sm">
                        <div className="text-xl mb-1">💰</div>
                        <div className="text-xs font-semibold">Add Money</div>
                      </button>
                      <button className="bg-white p-4 rounded-xl shadow-sm">
                        <div className="text-xl mb-1">📤</div>
                        <div className="text-xs font-semibold">Send</div>
                      </button>
                    </div>

                    <div className="bg-white rounded-xl p-4">
                      <div className="text-xs font-semibold text-gray-900 mb-3">Recent</div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-green-100 rounded-full"></div>
                            <span>Received</span>
                          </div>
                          <span className="text-green-600 font-semibold">+₱2,500</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-red-100 rounded-full"></div>
                            <span>Sent</span>
                          </div>
                          <span className="text-red-600 font-semibold">-₱1,200</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating Icon */}
              <div className="absolute -right-8 top-20 bg-white rounded-2xl p-4 shadow-xl">
                <Smartphone className="w-8 h-8 text-blue-600" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QR Code Section */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="bg-white rounded-3xl p-12 shadow-xl text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Scan to download</h2>
          <p className="text-gray-600 mb-8">Use your phone camera to scan the QR code</p>
          <div className="w-48 h-48 mx-auto bg-gray-100 rounded-2xl flex items-center justify-center">
            <div className="w-40 h-40 border-8 border-gray-900 rounded-xl relative">
              <div className="absolute inset-2 grid grid-cols-3 gap-1">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} className={`${i % 2 === 0 ? 'bg-gray-900' : 'bg-transparent'} rounded-sm`}></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
