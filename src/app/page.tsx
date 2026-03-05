'use client'

import { useState, useEffect } from 'react'
import { Terminal, AlertTriangle, Shield, ArrowRight, User, Phone, Link2, Zap, Cpu, Lock, Ghost, Menu, X, Home, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

export default function WhatsAppBotRentalPage() {
  const [currentPage, setCurrentPage] = useState<'rules' | 'order'>('rules')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    nama: '',
    nomor: '',
    linkGrup: ''
  })
  const [typedText, setTypedText] = useState('')
  const [cursorVisible, setCursorVisible] = useState(true)
  const [glitchActive, setGlitchActive] = useState(false)

  // Typing animation for title - only runs once on mount
  useEffect(() => {
    const fullText = 'SEWA BOT BY SENA X LANN'
    let index = 0
    const typingInterval = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.slice(0, index + 1))
        index++
      } else {
        clearInterval(typingInterval)
      }
    }, 100)
    return () => clearInterval(typingInterval)
  }, []) // Empty dependency array - only run once

  // Blinking cursor
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setCursorVisible(prev => !prev)
    }, 500)
    return () => clearInterval(cursorInterval)
  }, [])

  // Random glitch effect
  useEffect(() => {
    const glitchInterval = setInterval(() => {
      if (Math.random() > 0.95) {
        setGlitchActive(true)
        setTimeout(() => setGlitchActive(false), 100)
      }
    }, 100)
    return () => clearInterval(glitchInterval)
  }, [])

  const handleOrderWhatsApp = (ownerName: string, ownerPhone: string) => {
    if (!formData.nama || !formData.nomor || !formData.linkGrup) {
      alert('⚠️ ERROR: Data tidak lengkap! Silakan isi semua field.')
      return
    }

    const message = `Halo admin ${ownerName}, saya mau order sewa bot.

Nama: ${formData.nama}
Nomor: ${formData.nomor}
Link Grup: ${formData.linkGrup}
Paket: Sewa Bot 1 Bulan
Harga: 20K`

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${ownerPhone}?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/20 via-black to-blue-900/20 animate-gradient-shift" />
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 0, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 0, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          animation: 'gridMove 20s linear infinite'
        }} />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-green-500/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      {/* Scan lines */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.1), rgba(0,0,0,0.1) 1px, transparent 1px, transparent 2px)',
        animation: 'scanlines 8s linear infinite'
      }} />

      {/* Glitch overlay */}
      {glitchActive && (
        <div className="absolute inset-0 bg-red-500/10 pointer-events-none mix-blend-overlay" />
      )}

      {/* Fixed Header with Single Terminal Logo */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-green-500/30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Single Terminal Logo - Always visible */}
            <div className="flex items-center gap-2">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                <div className="w-3 h-3 rounded-full bg-yellow-500 animate-pulse" style={{ animationDelay: '0.2s' }} />
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" style={{ animationDelay: '0.4s' }} />
              </div>
              <div className="flex items-center gap-2 ml-2">
                <Terminal className="w-6 h-6 text-green-400 animate-pulse" />
                <span className="text-green-400 font-mono font-bold tracking-wider text-sm md:text-base glitch-text">
                  {typedText}
                  <span className={cursorVisible ? 'animate-pulse' : ''}>▌</span>
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-2">
              <Button
                onClick={() => setCurrentPage('rules')}
                variant={currentPage === 'rules' ? 'default' : 'ghost'}
                className={`font-mono text-sm ${currentPage === 'rules' ? 'bg-green-600 text-black' : 'text-green-400 hover:text-green-300'}`}
              >
                <Info className="w-4 h-4 mr-2" />
                RULES
              </Button>
              <Button
                onClick={() => setCurrentPage('order')}
                variant={currentPage === 'order' ? 'default' : 'ghost'}
                className={`font-mono text-sm ${currentPage === 'order' ? 'bg-green-600 text-black' : 'text-green-400 hover:text-green-300'}`}
              >
                <Terminal className="w-4 h-4 mr-2" />
                ORDER
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-green-400"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 space-y-2 animate-fade-in">
              <Button
                onClick={() => {
                  setCurrentPage('rules')
                  setMobileMenuOpen(false)
                }}
                variant={currentPage === 'rules' ? 'default' : 'ghost'}
                className={`w-full justify-start font-mono ${currentPage === 'rules' ? 'bg-green-600 text-black' : 'text-green-400 hover:text-green-300'}`}
              >
                <Info className="w-4 h-4 mr-2" />
                RULES
              </Button>
              <Button
                onClick={() => {
                  setCurrentPage('order')
                  setMobileMenuOpen(false)
                }}
                variant={currentPage === 'order' ? 'default' : 'ghost'}
                className={`w-full justify-start font-mono ${currentPage === 'order' ? 'bg-green-600 text-black' : 'text-green-400 hover:text-green-300'}`}
              >
                <Terminal className="w-4 h-4 mr-2" />
                ORDER
              </Button>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 pt-32 pb-20 px-4 min-h-screen flex items-center justify-center">
        {currentPage === 'rules' ? (
          <Card className="w-full max-w-2xl border-2 border-red-500/50 bg-black/80 backdrop-blur-sm shadow-[0_0_50px_rgba(239,68,68,0.3)] animate-pulse-glow">
            <CardHeader className="border-b border-red-500/30 bg-red-950/20">
              <div className="text-center space-y-2">
                <CardDescription className="text-red-400 font-mono text-lg">
                  ⚠️ CRITICAL WARNING ⚠️
                </CardDescription>
              </div>
            </CardHeader>

            <CardContent className="space-y-4 p-6">
              {/* Animated warning banner */}
              <div className="bg-red-950/50 border-2 border-red-500 p-4 rounded-lg animate-border-glow">
                <div className="flex items-center gap-3 text-red-400 font-mono">
                  <AlertTriangle className="w-8 h-8 animate-shake" />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-red-400 animate-pulse">
                      ⚠️ SECURITY PROTOCOLS
                    </h3>
                    <p className="text-sm text-red-400/70">
                      Violation will result in immediate termination
                    </p>
                  </div>
                </div>
              </div>

              {/* Rules list with animations */}
              <div className="space-y-3">
                {[
                  { icon: Ghost, text: 'NO SPAM', color: 'text-red-400' },
                  { icon: Phone, text: 'NO CALL', color: 'text-orange-400' },
                  { icon: Cpu, text: 'NO PC BOT', color: 'text-yellow-400' }
                ].map((rule, index) => (
                  <div
                    key={rule.text}
                    className="flex items-center gap-4 bg-black/40 border border-red-500/30 p-4 rounded-lg hover:border-red-500/70 transition-all duration-300 hover:scale-[1.02] hover:bg-red-950/30 group animate-slide-in"
                    style={{ animationDelay: `${index * 0.15}s` }}
                  >
                    <rule.icon className={`w-6 h-6 ${rule.color} group-hover:animate-bounce`} />
                    <span className={`font-mono text-lg font-bold ${rule.color} group-hover:text-white transition-colors`}>
                      {rule.text}
                    </span>
                    <div className="flex-1 text-right">
                      <span className="font-mono text-xs text-red-500/50">
                        [PROTOCOL_{index + 1}]
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Transaction warning */}
              <div className="bg-yellow-950/30 border border-yellow-500/50 p-4 rounded-lg animate-fade-in" style={{ animationDelay: '0.5s' }}>
                <div className="text-center font-mono">
                  <p className="text-yellow-400 text-xl font-bold animate-pulse">
                    ⚠️ ALL TRX NO REFF ⚠️
                  </p>
                </div>
              </div>

              {/* Consequences section */}
              <div className="bg-orange-950/30 border-2 border-orange-500/50 p-4 rounded-lg animate-fade-in" style={{ animationDelay: '0.7s' }}>
                <h3 className="font-bold text-orange-400 mb-3 font-mono flex items-center gap-2">
                  <Shield className="w-5 h-5 animate-pulse" />
                  CONSEQUENCES:
                </h3>
                <ul className="space-y-2 text-orange-400 font-mono">
                  <li className="flex items-start gap-2 animate-slide-in" style={{ animationDelay: '0.8s' }}>
                    <span className="text-red-500 animate-pulse">✗</span>
                    <span>Bot detected spam → Auto-terminate</span>
                  </li>
                  <li className="flex items-start gap-2 animate-slide-in" style={{ animationDelay: '0.9s' }}>
                    <span className="text-red-500 animate-pulse">✗</span>
                    <span>Payment → Non-refundable</span>
                  </li>
                  <li className="flex items-start gap-2 animate-slide-in" style={{ animationDelay: '1s' }}>
                    <span className="text-red-500 animate-pulse">✗</span>
                    <span>Bot access → Permanently revoked</span>
                  </li>
                </ul>
              </div>

              {/* Final warning */}
              <div className="bg-red-950/50 border-2 border-red-500 p-4 rounded-lg text-center animate-pulse-glow">
                <p className="text-red-400 font-mono text-lg font-bold">
                  [ALL RISKS YOUR RESPONSIBILITY]
                </p>
              </div>
            </CardContent>

            <CardFooter className="p-6 pt-0">
              <Button
                onClick={() => setCurrentPage('order')}
                className="w-full h-14 text-lg font-bold bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-black border-2 border-green-400 transition-all duration-300 flex items-center justify-center gap-3 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(34,197,94,0.5)] group"
              >
                <Terminal className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <span className="font-mono">I UNDERSTAND & PROCEED</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Button>
            </CardFooter>
          </Card>
        ) : (
          <Card className="w-full max-w-2xl border-2 border-green-500/50 bg-black/80 backdrop-blur-sm shadow-[0_0_50px_rgba(34,197,94,0.3)]">
            <CardHeader className="border-b border-green-500/30 bg-green-950/20">
              <div className="text-center space-y-2">
                <CardDescription className="text-green-400 font-mono text-lg">
                  [INITIALIZING ORDER PROTOCOL...]
                </CardDescription>
              </div>
            </CardHeader>

            <CardContent className="space-y-6 p-6">
              {/* Price display with animation */}
              <div className="bg-gradient-to-r from-green-950/50 to-blue-950/50 border-2 border-green-500/50 p-6 rounded-xl text-center relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-green-500/10 to-transparent animate-shimmer" />
                <p className="text-green-400 font-mono text-sm mb-1 animate-pulse">
                  [PRICE_PER_MONTH]
                </p>
                <p className="text-5xl font-bold text-green-400 font-mono animate-bounce-glow">
                  20K <span className="text-xl text-green-400/70">/ MONTH</span>
                </p>
                <div className="mt-3 flex justify-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-400 animate-pulse" />
                  <span className="text-yellow-400 font-mono text-sm">ACTIVE 24/7</span>
                </div>
              </div>

              {/* Form fields */}
              <div className="space-y-4">
                {[
                  { id: 'nama', label: 'NAMA', icon: User, placeholder: 'Masukkan nama Anda', type: 'text' },
                  { id: 'nomor', label: 'NOMOR WA', icon: Phone, placeholder: '6281234567890', type: 'tel' },
                  { id: 'linkGrup', label: 'LINK GRUP', icon: Link2, placeholder: 'https://chat.whatsapp.com/...', type: 'url' }
                ].map((field, index) => (
                  <div
                    key={field.id}
                    className="space-y-2 animate-slide-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <Label htmlFor={field.id} className="text-green-400 font-mono text-sm font-semibold flex items-center gap-2">
                      <field.icon className="w-4 h-4 animate-pulse" />
                      [{field.label}]
                    </Label>
                    <div className="relative group">
                      <Input
                        id={field.id}
                        type={field.type}
                        placeholder={field.placeholder}
                        value={formData[field.id as keyof typeof formData]}
                        onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                        className="h-12 text-base bg-black/50 border-green-500/50 text-green-400 placeholder:text-green-400/30 font-mono focus:border-green-400 focus:shadow-[0_0_20px_rgba(34,197,94,0.3)] transition-all duration-300 group-hover:border-green-400/70"
                        required
                      />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500/30 animate-pulse">
                        <Lock className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order buttons */}
              <div className="space-y-3 pt-2">
                <p className="text-center text-sm text-green-400/70 font-mono animate-pulse">
                  [SELECT_ADMIN_FOR_ORDER]
                </p>

                <Button
                  onClick={() => handleOrderWhatsApp('Lann', '6285119133951')}
                  className="w-full h-14 text-lg font-bold bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-black border-2 border-green-400 transition-all duration-300 flex items-center justify-center gap-3 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(34,197,94,0.5)] group animate-slide-in"
                  style={{ animationDelay: '0.3s' }}
                >
                  <Terminal className="w-5 h-5 group-hover:animate-spin" />
                  <span className="font-mono">ORDER TO LANN</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </Button>

                <Button
                  onClick={() => handleOrderWhatsApp('Sena', '6282197350500')}
                  className="w-full h-14 text-lg font-bold bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white border-2 border-blue-400 transition-all duration-300 flex items-center justify-center gap-3 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] group animate-slide-in"
                  style={{ animationDelay: '0.4s' }}
                >
                  <Terminal className="w-5 h-5 group-hover:animate-spin" />
                  <span className="font-mono">ORDER TO SENA</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </Button>
              </div>

              {/* Back button */}
              <Button
                onClick={() => setCurrentPage('rules')}
                variant="ghost"
                className="w-full h-10 text-sm text-green-400/70 hover:text-green-400 hover:bg-green-950/30 font-mono transition-all duration-300 group"
              >
                <ArrowRight className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform rotate-180" />
                [BACK_TO_RULES]
              </Button>
            </CardContent>
          </Card>
        )}
      </main>

      {/* Sticky Footer */}
      <footer className="fixed bottom-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-t border-green-500/30">
        <div className="container mx-auto px-4 py-4">
          <p className="text-center text-xs text-green-400/50 font-mono">
            © 2024 SEWA BOT BY SENA X LANN // SECURE CONNECTION ESTABLISHED
          </p>
        </div>
      </footer>

      {/* Custom animations */}
      <style jsx>{`
        @keyframes gridMove {
          0% { background-position: 0 0; }
          100% { background-position: 50px 50px; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.3; }
          25% { transform: translateY(-20px) translateX(10px); opacity: 0.6; }
          50% { transform: translateY(-40px) translateX(-10px); opacity: 0.3; }
          75% { transform: translateY(-20px) translateX(10px); opacity: 0.6; }
        }
        @keyframes scanlines {
          0% { transform: translateY(0); }
          100% { transform: translateY(100%); }
        }
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes bounceGlow {
          0%, 100% { transform: scale(1); text-shadow: 0 0 10px rgba(34,197,94,0.5); }
          50% { transform: scale(1.05); text-shadow: 0 0 20px rgba(34,197,94,0.8); }
        }
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        @keyframes borderGlow {
          0%, 100% { border-color: rgba(239, 68, 68, 0.3); }
          50% { border-color: rgba(239, 68, 68, 0.8); }
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 50px rgba(239, 68, 68, 0.3); }
          50% { box-shadow: 0 0 80px rgba(239, 68, 68, 0.5); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes glitch {
          0% { text-shadow: 2px 0 red, -2px 0 cyan; }
          25% { text-shadow: -2px 0 red, 2px 0 cyan; }
          50% { text-shadow: 2px 0 cyan, -2px 0 red; }
          75% { text-shadow: -2px 0 cyan, 2px 0 red; }
          100% { text-shadow: 2px 0 red, -2px 0 cyan; }
        }
        .animate-float {
          animation: float 10s ease-in-out infinite;
        }
        .animate-shimmer {
          animation: shimmer 3s ease-in-out infinite;
        }
        .animate-bounce-glow {
          animation: bounceGlow 2s ease-in-out infinite;
        }
        .animate-slide-in {
          animation: slideIn 0.5s ease-out backwards;
        }
        .animate-gradient-shift {
          animation: gradientShift 10s ease-in-out infinite;
          background-size: 200% 200%;
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out infinite;
        }
        .animate-border-glow {
          animation: borderGlow 2s ease-in-out infinite;
        }
        .animate-pulse-glow {
          animation: pulseGlow 2s ease-in-out infinite;
        }
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out backwards;
        }
        .glitch-text:hover {
          animation: glitch 0.3s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
