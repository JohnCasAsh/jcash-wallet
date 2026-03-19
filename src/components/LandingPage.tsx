import { Page } from '../App';
import { ChevronRight, DollarSign, Shield, Zap, ShoppingBag, Store, Sparkles, TrendingUp, QrCode, Smartphone, Check } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ShopeeLogo, LazadaLogo, GrabLogo, FoodPandaLogo, QRPHLogo } from './PaymentLogos';

interface LandingPageProps {
  onNavigate: (page: Page) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, -100]);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Header */}
      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 px-6 py-4 flex items-center justify-between max-w-7xl mx-auto z-50 bg-white/80 backdrop-blur-lg rounded-b-2xl"
      >
        <motion.div 
          className="flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          <motion.div 
            className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <DollarSign className="w-6 h-6 text-white" />
          </motion.div>
          <span className="font-bold text-xl bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">JCASH</span>
        </motion.div>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Features</a>
          <a href="#shop" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Shop</a>
          <a href="#partners" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Partners</a>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('signin')}
            className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:shadow-xl transition-all"
          >
            Sign In
          </motion.button>
        </nav>
      </motion.header>

      {/* Hero Section with Phone Mockup */}
      <section ref={heroRef} className="min-h-screen flex items-center justify-center pt-20 px-6 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"
            animate={{ 
              scale: [1, 1.2, 1],
              x: [0, 50, 0],
              y: [0, 30, 0],
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"
            animate={{ 
              scale: [1, 1.3, 1],
              x: [0, -50, 0],
              y: [0, -50, 0],
            }}
            transition={{ duration: 10, repeat: Infinity }}
          />
        </div>

        <motion.div 
          className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10"
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
        >
          {/* Left Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <motion.div 
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full mb-6"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-600">App Wallet for Local Shopping</span>
              </motion.div>
              
              <h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                Buy Local,
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Pay Easy
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Your all-in-one wallet system for buying local products. Shop from your favorite Philippine stores with instant QR payments.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgba(59, 130, 246, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onNavigate('createaccount')}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2 group"
                >
                  Get Started Free
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </motion.div>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onNavigate('download')}
                  className="px-8 py-4 bg-white text-gray-900 rounded-xl hover:bg-gray-50 transition-colors border-2 border-gray-200 font-semibold"
                >
                  Download App
                </motion.button>
              </div>
            </motion.div>

            {/* Trust Badges */}
            <motion.div 
              className="flex items-center gap-8 pt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <div>
                <div className="text-3xl font-bold text-gray-900">50K+</div>
                <div className="text-sm text-gray-600">Happy Users</div>
              </div>
              <div className="h-12 w-px bg-gray-300"></div>
              <div>
                <div className="text-3xl font-bold text-gray-900">₱10M+</div>
                <div className="text-sm text-gray-600">Daily Transactions</div>
              </div>
              <div className="h-12 w-px bg-gray-300"></div>
              <div>
                <div className="text-3xl font-bold text-gray-900">5K+</div>
                <div className="text-sm text-gray-600">Local Shops</div>
              </div>
            </motion.div>
          </div>

          {/* Right - Phone Mockup */}
          <motion.div 
            className="relative flex justify-center"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            {/* Phone Frame */}
            <motion.div 
              className="relative"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              {/* Phone Body */}
              <div className="relative w-[320px] h-[650px] bg-gray-900 rounded-[3rem] p-3 shadow-2xl">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-gray-900 rounded-b-3xl z-10"></div>
                
                {/* Screen */}
                <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
                  {/* Status Bar */}
                  <div className="absolute top-0 left-0 right-0 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-between px-8 text-white text-xs z-20">
                    <span>9:41</span>
                    <div className="flex items-center gap-1">
                      <div className="w-4 h-3 border border-white rounded-sm"></div>
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                  </div>

                  {/* App Content */}
                  <motion.div 
                    className="absolute inset-0 pt-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                  >
                    {/* Header */}
                    <div className="px-6 py-4 bg-gradient-to-br from-blue-600 to-indigo-600">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                            <DollarSign className="w-5 h-5 text-blue-600" />
                          </div>
                          <span className="font-bold text-white">JCASH</span>
                        </div>
                        <QrCode className="w-6 h-6 text-white" />
                      </div>
                      
                      <div className="text-white/80 text-xs mb-1">Total Balance</div>
                      <motion.div 
                        className="text-3xl font-bold text-white mb-4"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        ₱76,450.00
                      </motion.div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-white/20 backdrop-blur-lg rounded-xl p-3">
                          <div className="text-white/80 text-xs mb-1">💰 Add Money</div>
                        </div>
                        <div className="bg-white/20 backdrop-blur-lg rounded-xl p-3">
                          <div className="text-white/80 text-xs mb-1">📤 Send</div>
                        </div>
                      </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="px-6 py-4 bg-gray-50">
                      <div className="text-xs font-semibold text-gray-500 mb-3">Recent</div>
                      <motion.div 
                        className="space-y-2"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2 }}
                      >
                        <div className="bg-white rounded-xl p-3 flex items-center justify-between shadow-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                              <span className="text-xs">✅</span>
                            </div>
                            <div>
                              <div className="text-xs font-semibold text-gray-900">Received</div>
                              <div className="text-xs text-gray-500">Today</div>
                            </div>
                          </div>
                          <div className="text-xs font-bold text-green-600">+₱2,500</div>
                        </div>
                        
                        <div className="bg-white rounded-xl p-3 flex items-center justify-between shadow-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                              <span className="text-xs">📦</span>
                            </div>
                            <div>
                              <div className="text-xs font-semibold text-gray-900">Sent</div>
                              <div className="text-xs text-gray-500">Yesterday</div>
                            </div>
                          </div>
                          <div className="text-xs font-bold text-red-600">-₱1,200</div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                className="absolute -right-8 top-20 bg-white rounded-2xl p-4 shadow-xl"
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 5, 0]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="text-2xl">🎉</div>
                <div className="text-xs font-bold text-gray-900 mt-1">₱500 Saved!</div>
              </motion.div>

              <motion.div
                className="absolute -left-8 bottom-32 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-4 shadow-xl text-white"
                animate={{ 
                  y: [0, 10, 0],
                  rotate: [0, -5, 0]
                }}
                transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
              >
                <div className="text-xs font-bold">Cashback</div>
                <div className="text-xl font-bold">+₱150</div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* People Using Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Loved by Filipinos
            </h2>
            <p className="text-xl text-gray-600">
              Join thousands who shop local with JCASH every day
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                image: "https://images.unsplash.com/photo-1601697014033-d65171ae93eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGZpbGlwaW5vJTIwd29tYW4lMjBzaG9wcGluZyUyMHNtYXJ0cGhvbmV8ZW58MXx8fHwxNzcwMTkzNjM3fDA&ixlib=rb-4.1.0&q=80&w=1080",
                name: "Maria Santos",
                role: "Online Shopper",
                quote: "I buy from local stores daily. JCASH makes it so easy!"
              },
              {
                image: "https://images.unsplash.com/photo-1687161057259-ef22fed90624?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMHBlcnNvbiUyMGV4Y2l0ZWQlMjBtb2JpbGUlMjBwYXltZW50fGVufDF8fHx8MTc3MDE5MzYzOHww&ixlib=rb-4.1.0&q=80&w=1080",
                name: "Juan dela Cruz",
                role: "Small Business Owner",
                quote: "Perfect for receiving payments from customers!"
              },
              {
                image: "https://images.unsplash.com/photo-1716749652823-92e7e6bf7623?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBjZWxlYnJhdGluZyUyMHN1Y2Nlc3MlMjBwaG9uZXxlbnwxfHx8fDE3NzAxOTM2Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
                name: "Ana Reyes",
                role: "Freelancer",
                quote: "My go-to app for all my shopping needs. Amazing!"
              }
            ].map((person, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
              >
                <div className="bg-white rounded-3xl overflow-hidden shadow-xl">
                  <div className="h-80 overflow-hidden">
                    <ImageWithFallback
                      src={person.image}
                      alt={person.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-yellow-400">⭐</span>
                      ))}
                    </div>
                    <p className="text-gray-600 mb-4 italic">"{person.quote}"</p>
                    <div className="font-bold text-gray-900">{person.name}</div>
                    <div className="text-sm text-gray-500">{person.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Everything you need
            </h2>
            <p className="text-xl text-gray-600">
              A complete wallet solution for your local shopping
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: QrCode,
                title: "QR PH Payments",
                description: "Instant payments using InstaPay & PESONet QR codes",
                color: "from-blue-500 to-blue-600",
                gradient: "bg-blue-50"
              },
              {
                icon: ShoppingBag,
                title: "Local Products",
                description: "Shop from thousands of Philippine stores & markets",
                color: "from-green-500 to-green-600",
                gradient: "bg-green-50"
              },
              {
                icon: Shield,
                title: "Secure & Safe",
                description: "Bank-level encryption keeps your money protected",
                color: "from-purple-500 to-purple-600",
                gradient: "bg-purple-50"
              },
              {
                icon: Zap,
                title: "Instant Transfer",
                description: "Send and receive money in seconds, 24/7",
                color: "from-orange-500 to-orange-600",
                gradient: "bg-orange-50"
              },
              {
                icon: Store,
                title: "5K+ Merchants",
                description: "Pay at your favorite local stores nationwide",
                color: "from-pink-500 to-pink-600",
                gradient: "bg-pink-50"
              },
              {
                icon: TrendingUp,
                title: "Track Spending",
                description: "Monitor your expenses and savings in real-time",
                color: "from-indigo-500 to-indigo-600",
                gradient: "bg-indigo-50"
              }
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  className="bg-white rounded-3xl p-8 shadow-lg"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ 
                    y: -10, 
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                    transition: { type: "spring", stiffness: 300 }
                  }}
                >
                  <motion.div 
                    className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6`}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partner Apps Section */}
      <section id="partners" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Shop at Your Favorite Apps
            </h2>
            <p className="text-xl text-gray-600">
              JCASH works seamlessly with popular Philippine platforms
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {[
              { logo: ShopeeLogo, name: "Shopee" },
              { logo: LazadaLogo, name: "Lazada" },
              { logo: GrabLogo, name: "Grab" },
              { logo: FoodPandaLogo, name: "FoodPanda" },
              { logo: QRPHLogo, name: "QR PH" }
            ].map((partner, index) => {
              const LogoComponent = partner.logo;
              return (
                <motion.div
                  key={index}
                  className="flex flex-col items-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                >
                  <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-lg bg-white p-2">
                    <LogoComponent className="w-full h-full" />
                  </div>
                  <span className="mt-3 text-sm font-semibold text-gray-700">{partner.name}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Local Market Section */}
      <section id="shop" className="py-20 px-6 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-bold text-gray-900 mb-6">
                Support Local Markets
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                From fresh produce to handmade crafts, buy directly from Filipino vendors and support your local economy.
              </p>
              
              <div className="space-y-4">
                {[
                  "Fresh fruits & vegetables",
                  "Handmade crafts & goods",
                  "Local food & delicacies",
                  "Clothing & accessories"
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700 font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <motion.div 
                className="rounded-3xl overflow-hidden shadow-2xl"
                whileHover={{ scale: 1.02 }}
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1581999524805-59b98cdaacfe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxpcGlubyUyMG1hcmtldCUyMGxvY2FsJTIwcHJvZHVjdHN8ZW58MXx8fHwxNzcwMTkzNjM4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Local market"
                  className="w-full h-[500px] object-cover"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-12 text-center text-white relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            {/* Animated Background */}
            <motion.div
              className="absolute top-0 left-0 w-full h-full opacity-20"
              style={{
                backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
                backgroundSize: "50px 50px"
              }}
              animate={{
                backgroundPosition: ["0px 0px", "50px 50px"]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
            
            <div className="relative z-10">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-6xl mb-6"
              >
                🎉
              </motion.div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Start Shopping Local?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Join 50,000+ Filipinos who trust JCASH for their daily purchases
              </p>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('createaccount')}
                className="px-12 py-5 bg-white text-blue-600 rounded-xl hover:bg-gray-100 transition-colors font-bold text-lg"
              >
                Create Free Account
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-lg">JCASH</span>
              </div>
              <p className="text-gray-400 text-sm">Your finances, simplified.</p>
            </div>
            
            <div>
              <h3 className="font-bold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Compliance</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-800 text-center text-sm text-gray-400">
            © 2026 JCASH. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
