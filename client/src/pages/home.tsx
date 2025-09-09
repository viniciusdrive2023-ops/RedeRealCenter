import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FaApple, FaGooglePlay, FaInstagram, FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";
import { Fuel, Gift, MapPin, Download, UserPlus, Trophy, Shield, Smartphone, Star, User } from "lucide-react";
import logoRRC from "@assets/fundo transparente_1754003066988.png";
import appScreenshot from "@assets/Sem Título-1_1757452706884.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[var(--real-green-dark)] via-[var(--real-green-medium)] to-[var(--real-green-dark)] text-white overflow-hidden min-h-[75vh] flex items-center">
        {/* Dynamic Background */}
        <div className="absolute inset-0">
          {/* Animated Gradient Orbs */}
          <div className="absolute top-20 left-20 w-96 h-96 bg-[var(--real-yellow)]/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-32 right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-[var(--real-green-medium)]/30 rounded-full blur-2xl animate-pulse delay-500"></div>
          
          {/* Geometric Shapes */}
          <div className="absolute top-32 right-32 w-20 h-20 border-2 border-[var(--real-yellow)]/30 rotate-45 animate-spin-slow"></div>
          <div className="absolute bottom-40 left-40 w-16 h-16 bg-white/10 transform rotate-12 animate-bounce delay-700"></div>
          
          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="grid grid-cols-12 h-full">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="border-r border-white/20"></div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/6 animate-float">
            <div className="w-12 h-12 bg-gradient-to-br from-[var(--real-yellow)] to-yellow-300 rounded-2xl flex items-center justify-center shadow-lg backdrop-blur-sm">
              <Fuel className="text-[var(--real-green-dark)] text-lg" />
            </div>
          </div>
          <div className="absolute top-2/3 right-1/5 animate-float delay-1000">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-lg border border-white/30">
              <Gift className="text-[var(--real-yellow)] text-lg" />
            </div>
          </div>
          <div className="absolute bottom-1/4 left-1/4 animate-float delay-500">
            <div className="w-10 h-10 bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg">
              <MapPin className="text-[var(--real-yellow)] text-sm" />
            </div>
          </div>
          <div className="absolute top-1/3 right-1/4 animate-float delay-1500">
            <div className="w-14 h-14 bg-gradient-to-br from-[var(--real-green-medium)] to-[var(--real-green-dark)] rounded-2xl flex items-center justify-center shadow-xl">
              <Star className="text-[var(--real-yellow)] text-lg fill-current" />
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-6 py-8 lg:py-12 max-w-7xl">
          {/* Mobile Layout */}
          <div className="lg:hidden flex flex-col items-center space-y-8">
            {/* 1. Título */}
            <div className="text-center px-4">
              <h1 className="text-3xl sm:text-4xl font-black mb-6 leading-tight bg-gradient-to-r from-white via-white to-[var(--real-yellow)] bg-clip-text text-transparent animate-gradient bg-size-200">
                O jeito mais fácil de <span className="bg-gradient-to-r from-[var(--real-yellow)] to-yellow-300 bg-clip-text text-transparent">abastecer</span>, economizar e ganhar recompensas.
              </h1>
              
              {/* 2. Subtítulo */}
              <p className="text-lg text-white/90 leading-relaxed font-medium mb-8">
                Junte-se a milhares de motoristas que transformam seus abastecimentos em descontos e prêmios exclusivos. Baixe o app e comece a economizar hoje mesmo!
              </p>
            </div>

            {/* 3. Imagem do app (maior e centralizada) */}
            <div className="relative flex justify-center w-full max-w-sm">
              <div className="relative">
                {/* Phone Shadow */}
                <div className="absolute top-4 left-4 w-80 h-[580px] bg-black/20 rounded-[3rem] blur-xl"></div>
                
                {/* Phone Frame */}
                <div className="relative w-80 h-[580px] bg-gradient-to-b from-gray-800 to-black rounded-[3rem] p-1 shadow-2xl border border-gray-700">
                  {/* Screen */}
                  <div className="w-full h-full bg-black rounded-[2.8rem] overflow-hidden relative">
                    {/* Dynamic Island */}
                    <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-32 h-8 bg-black rounded-full z-20 border border-gray-600"></div>
                    
                    {/* Real App Screenshot */}
                    <img 
                      src={appScreenshot}
                      alt="Rede Real Center App - Selecionar Postos"
                      className="w-full h-full object-cover rounded-[2.7rem]" 
                      style={{ objectPosition: '50% 40%' }}
                    />
                  </div>
                </div>
                
                {/* Floating Background Elements */}
                <div className="absolute -z-10 top-8 -left-8 w-80 h-[580px] bg-[var(--real-yellow)]/30 rounded-[3rem] blur-3xl opacity-60"></div>
                <div className="absolute -z-20 top-16 -left-16 w-80 h-[580px] bg-[var(--real-green-medium)]/20 rounded-[3rem] blur-[60px] opacity-40"></div>
              </div>
            </div>

            {/* 4. Selo de confiança (compacto) */}
            <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-6 bg-white/5 backdrop-blur-md rounded-2xl px-6 py-4 border border-white/10">
              <div className="flex items-center space-x-2">
                <Download className="w-5 h-5 text-[var(--real-yellow)]" />
                <span className="font-bold text-white">+10 mil downloads</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-[var(--real-yellow)] text-lg">4.9</span>
                <Star className="w-5 h-5 fill-[var(--real-yellow)] text-[var(--real-yellow)]" />
                <span className="font-bold text-white">nas lojas</span>
              </div>
            </div>
            
            {/* 5. Botões de download (bloco destacado) */}
            <div className="w-full max-w-md">
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 shadow-2xl">
                <div className="text-center mb-4">
                  <p className="text-white font-semibold text-sm uppercase tracking-wider">Baixe agora</p>
                </div>
                <div className="flex flex-col gap-4">
                  <Button className="bg-black/90 hover:bg-black text-white px-8 py-4 rounded-2xl flex items-center justify-center space-x-4 transition-all transform hover:scale-105 shadow-xl h-auto group w-full">
                    <FaApple className="text-4xl group-hover:scale-110 transition-transform" />
                    <div className="text-left">
                      <div className="text-sm opacity-90">Baixar na</div>
                      <div className="font-bold text-xl">App Store</div>
                    </div>
                  </Button>
                  
                  <Button className="bg-black/90 hover:bg-black text-white px-8 py-4 rounded-2xl flex items-center justify-center space-x-4 transition-all transform hover:scale-105 shadow-xl h-auto group w-full">
                    <FaGooglePlay className="text-4xl group-hover:scale-110 transition-transform" />
                    <div className="text-left">
                      <div className="text-sm opacity-90">Disponível no</div>
                      <div className="font-bold text-xl">Google Play</div>
                    </div>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="hidden lg:grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left relative z-10">
              <div className="inline-block">
                <h1 className="text-5xl font-black mb-4 leading-tight bg-gradient-to-r from-white via-white to-[var(--real-yellow)] bg-clip-text text-transparent animate-gradient bg-size-200">
                  O jeito mais fácil de <span className="bg-gradient-to-r from-[var(--real-yellow)] to-yellow-300 bg-clip-text text-transparent">abastecer</span>, economizar e ganhar recompensas.
                </h1>
              </div>

              <p className="text-xl mb-6 text-white/90 leading-relaxed font-medium">
                Junte-se a milhares de motoristas que transformam seus abastecimentos em descontos e prêmios exclusivos. Baixe o app e comece a economizar hoje mesmo!
              </p>
              
              {/* Trust Badge */}
              <div className="flex items-center justify-start space-x-6 mb-8">
                <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 border border-white/20">
                  <Download className="w-5 h-5 text-[var(--real-yellow)]" />
                  <span className="font-bold text-white">+10 mil downloads</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 border border-white/20">
                  <span className="font-bold text-[var(--real-yellow)] text-lg">4.9</span>
                  <Star className="w-5 h-5 fill-[var(--real-yellow)] text-[var(--real-yellow)]" />
                  <span className="font-bold text-white">nas lojas</span>
                </div>
              </div>
              
              {/* Download Buttons */}
              <div className="flex gap-6 justify-start" id="download">
                <Button className="bg-black/80 backdrop-blur-md hover:bg-black text-white px-8 py-4 rounded-2xl flex items-center space-x-4 transition-all transform hover:scale-105 shadow-2xl border border-white/20 h-auto group">
                  <FaApple className="text-3xl group-hover:scale-110 transition-transform" />
                  <div className="text-left">
                    <div className="text-sm opacity-90">Baixar na</div>
                    <div className="font-bold text-lg">App Store</div>
                  </div>
                </Button>
                
                <Button className="bg-black/80 backdrop-blur-md hover:bg-black text-white px-8 py-4 rounded-2xl flex items-center space-x-4 transition-all transform hover:scale-105 shadow-2xl border border-white/20 h-auto group">
                  <FaGooglePlay className="text-3xl group-hover:scale-110 transition-transform" />
                  <div className="text-left">
                    <div className="text-sm opacity-90">Disponível no</div>
                    <div className="font-bold text-lg">Google Play</div>
                  </div>
                </Button>
              </div>
            </div>
            
            {/* Phone Mockup Desktop */}
            <div className="relative flex justify-center">
              <div className="relative">
                {/* Phone Shadow */}
                <div className="absolute top-4 left-4 w-72 h-[520px] bg-black/25 rounded-[2.5rem] blur-xl"></div>
                
                {/* Phone Frame */}
                <div className="relative w-72 h-[520px] bg-gradient-to-b from-gray-800 to-black rounded-[2.5rem] p-1 shadow-2xl border border-gray-700 transform hover:scale-105 transition-all duration-300">
                  <div className="w-full h-full bg-black rounded-[2.3rem] overflow-hidden relative">
                    {/* Dynamic Island */}
                    <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-28 h-7 bg-black rounded-full z-20 border border-gray-600"></div>
                    
                    {/* Real App Screenshot */}
                    <img 
                      src={appScreenshot}
                      alt="Rede Real Center App - Selecionar Postos"
                      className="w-full h-full object-cover rounded-[2.2rem]"
                      style={{ objectPosition: '50% 40%' }}
                    />
                  </div>
                </div>
                
                {/* Floating Background Elements */}
                <div className="absolute -z-10 top-6 -left-6 w-72 h-[520px] bg-[var(--real-yellow)]/25 rounded-[2.5rem] blur-2xl opacity-60"></div>
                <div className="absolute -z-20 top-12 -left-12 w-72 h-[520px] bg-[var(--real-green-medium)]/15 rounded-[2.5rem] blur-3xl opacity-40"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 via-white to-[var(--real-gray)]/20 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-20 w-72 h-72 bg-[var(--real-yellow)]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-64 h-64 bg-[var(--real-green-medium)]/10 rounded-full blur-2xl"></div>
        </div>
        
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="text-center mb-20">
            <div className="inline-block mb-4 px-4 py-2 bg-[var(--real-yellow)]/20 rounded-full border border-[var(--real-yellow)]/30">
              <span className="text-[var(--real-green-dark)] font-semibold text-sm uppercase tracking-wider">Vantagens Exclusivas</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-6xl font-black real-green-dark mb-6 leading-tight">
              Por que escolher a <span className="bg-gradient-to-r from-[var(--real-green-dark)] to-[var(--real-green-medium)] bg-clip-text text-transparent">Rede Real Center</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Descubra os benefícios que só o app da Rede Real Center oferece para você ter mais vantagens a cada abastecida.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
            <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 text-center group hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--real-green-dark)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="p-10 relative z-10">
                <div className="w-20 h-20 bg-gradient-to-br from-[var(--real-green-dark)] to-[var(--real-green-medium)] rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl">
                  <Fuel className="text-white text-3xl" />
                </div>
                <h3 className="text-2xl font-black real-green-dark mb-6">Abasteça com Desconto</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Pague menos em cada litro. Acompanhe os preços em tempo real e ative descontos exclusivos pelo app.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 text-center group hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--real-yellow)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="p-10 relative z-10">
                <div className="w-20 h-20 bg-gradient-to-br from-[var(--real-yellow)] to-yellow-300 rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl">
                  <Gift className="text-[var(--real-green-dark)] text-3xl" />
                </div>
                <h3 className="text-2xl font-black real-green-dark mb-6">Ganhe Recompensas</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Cada abastecimento gera pontos que podem ser trocados por produtos, serviços e descontos especiais para você.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 text-center group hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--real-green-medium)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="p-10 relative z-10">
                <div className="w-20 h-20 bg-gradient-to-br from-[var(--real-green-medium)] to-[var(--real-green-dark)] rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl">
                  <MapPin className="text-white text-3xl" />
                </div>
                <h3 className="text-2xl font-black real-green-dark mb-6">Encontre o Posto Ideal</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Localize facilmente o posto Real Center mais próximo, verifique os combustíveis disponíveis e trace sua rota.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-[var(--real-green-dark)] to-[var(--real-green-medium)] text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="text-center mb-20">
            <div className="inline-block mb-4 px-4 py-2 bg-[var(--real-yellow)]/20 rounded-full border border-[var(--real-yellow)]/30">
              <span className="text-[var(--real-yellow)] font-semibold text-sm uppercase tracking-wider">Simples e Rápido</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-6xl font-black mb-6 leading-tight">
              É <span className="text-[var(--real-yellow)]">simples e rápido</span>
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Em apenas 4 passos você já começa a aproveitar todas as vantagens.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
            <div className="text-center group relative">
              {/* Connection Line */}
              <div className="hidden md:block absolute top-10 left-1/2 w-full h-0.5 bg-white/20 z-0"></div>
              
              <div className="relative mb-8 z-10">
                <div className="w-24 h-24 bg-gradient-to-br from-[var(--real-yellow)] to-yellow-300 rounded-3xl flex items-center justify-center mx-auto shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 relative">
                  <Download className="text-[var(--real-green-dark)] text-3xl" />
                  <div className="absolute -top-3 -right-3 w-10 h-10 bg-white text-[var(--real-green-dark)] rounded-full flex items-center justify-center text-lg font-black shadow-lg">1</div>
                </div>
              </div>
              <h3 className="text-2xl font-black mb-4 text-white">Baixe o app</h3>
              <p className="text-white/80 text-lg leading-relaxed">Disponível para iOS e Android.</p>
            </div>
            
            <div className="text-center group relative">
              {/* Connection Line */}
              <div className="hidden md:block absolute top-10 left-1/2 w-full h-0.5 bg-white/20 z-0"></div>
              
              <div className="relative mb-8 z-10">
                <div className="w-24 h-24 bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center mx-auto shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 relative border border-white/30">
                  <UserPlus className="text-[var(--real-yellow)] text-3xl" />
                  <div className="absolute -top-3 -right-3 w-10 h-10 bg-white text-[var(--real-green-dark)] rounded-full flex items-center justify-center text-lg font-black shadow-lg">2</div>
                </div>
              </div>
              <h3 className="text-2xl font-black mb-4 text-white">Cadastre-se</h3>
              <p className="text-white/80 text-lg leading-relaxed">É rápido, fácil e seguro.</p>
            </div>
            
            <div className="text-center group relative">
              {/* Connection Line */}
              <div className="hidden md:block absolute top-10 left-1/2 w-full h-0.5 bg-white/20 z-0"></div>
              
              <div className="relative mb-8 z-10">
                <div className="w-24 h-24 bg-gradient-to-br from-[var(--real-green-medium)] to-[var(--real-green-dark)] rounded-3xl flex items-center justify-center mx-auto shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 relative">
                  <Fuel className="text-white text-3xl" />
                  <div className="absolute -top-3 -right-3 w-10 h-10 bg-white text-[var(--real-green-dark)] rounded-full flex items-center justify-center text-lg font-black shadow-lg">3</div>
                </div>
              </div>
              <h3 className="text-2xl font-black mb-4 text-white">Abasteça e Acumule</h3>
              <p className="text-white/80 text-lg leading-relaxed">Identifique-se no posto e junte pontos.</p>
            </div>
            
            <div className="text-center group relative">
              <div className="relative mb-8 z-10">
                <div className="w-24 h-24 bg-gradient-to-br from-[var(--real-yellow)] to-yellow-300 rounded-3xl flex items-center justify-center mx-auto shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 relative">
                  <Trophy className="text-[var(--real-green-dark)] text-3xl" />
                  <div className="absolute -top-3 -right-3 w-10 h-10 bg-white text-[var(--real-green-dark)] rounded-full flex items-center justify-center text-lg font-black shadow-lg">4</div>
                </div>
              </div>
              <h3 className="text-2xl font-black mb-4 text-white">Troque por Vantagens</h3>
              <p className="text-white/80 text-lg leading-relaxed">Use seus pontos para obter descontos, produtos e serviços.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-r from-[var(--real-green-dark)] to-[var(--real-green-medium)] text-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              O que nossos clientes dizem
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Confiança que se reflete na satisfação de quem abastece com a gente.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white/10 backdrop-blur-sm border border-white/20">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <div className="flex real-yellow">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-lg mb-6 leading-relaxed">
                  "Adoro a facilidade de checar o preço dos combustíveis pelo app. <strong>Realmente ajuda a economizar de verdade</strong> no fim do mês."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-real-yellow rounded-full flex items-center justify-center mr-4">
                    <User className="real-green-dark" />
                  </div>
                  <div>
                    <div className="font-semibold">Carla S.</div>
                    <div className="text-white/70 text-sm">Cliente desde 2022</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-sm border border-white/20">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <div className="flex real-yellow">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-lg mb-6 leading-relaxed">
                  "Sempre abasteço na Rede Real Center, e o app tornou tudo mais prático. <strong>Acumular pontos e trocar por produtos é muito fácil!</strong>"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-real-yellow rounded-full flex items-center justify-center mr-4">
                    <User className="real-green-dark" />
                  </div>
                  <div>
                    <div className="font-semibold">Marcos L.</div>
                    <div className="text-white/70 text-sm">Cliente desde 2021</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-sm border border-white/20">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <div className="flex real-yellow">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-lg mb-6 leading-relaxed">
                  "O app é excelente e o atendimento nos postos é sempre nota 10. <strong>A melhor rede da região, sem dúvidas.</strong> Recomendo a todos!"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-real-yellow rounded-full flex items-center justify-center mr-4">
                    <User className="real-green-dark" />
                  </div>
                  <div>
                    <div className="font-semibold">Juliana P.</div>
                    <div className="text-white/70 text-sm">Cliente desde 2023</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="py-20 lg:py-32 bg-gray-100">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-black text-[var(--real-green-dark)] mb-6">
              Encontre um Real Center perto de você
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
              Estamos sempre por perto para oferecer o melhor em combustível e serviços. Localize a unidade mais próxima!
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1: Posto Real Center II */}
            <Card className="bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-[var(--real-green-dark)] rounded-full flex items-center justify-center mr-4">
                    <Fuel className="text-[var(--real-yellow)] text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[var(--real-green-dark)] mb-1">
                      Posto Real Center II
                    </h3>
                  </div>
                </div>
                
                <div className="mb-6">
                  <div className="flex items-start space-x-2 mb-3">
                    <MapPin className="w-5 h-5 text-[var(--real-green-dark)] mt-0.5 flex-shrink-0" />
                    <p className="text-gray-700 font-medium">
                      Avenida João Paulo II, 1270 - Jardim Planalto, Teixeira de Freitas - BA
                    </p>
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="font-semibold text-[var(--real-green-dark)] mb-3">Serviços:</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div>⛽ Gasolina, Etanol, Diesel</div>
                    <div>🏪 Conveniência 24h</div>
                  </div>
                </div>

                <Button className="w-full bg-[var(--real-green-dark)] hover:bg-[var(--real-green-medium)] text-white py-3 rounded-xl flex items-center justify-center space-x-2 transition-all">
                  <MapPin className="w-5 h-5" />
                  <span>Ver no Google Maps</span>
                </Button>
              </CardContent>
            </Card>

            {/* Card 2: Posto Real Center */}
            <Card className="bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-[var(--real-green-dark)] rounded-full flex items-center justify-center mr-4">
                    <Fuel className="text-[var(--real-yellow)] text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[var(--real-green-dark)] mb-1">
                      Posto Real Center
                    </h3>
                  </div>
                </div>
                
                <div className="mb-6">
                  <div className="flex items-start space-x-2 mb-3">
                    <MapPin className="w-5 h-5 text-[var(--real-green-dark)] mt-0.5 flex-shrink-0" />
                    <p className="text-gray-700 font-medium">
                      Avenida Perimetral, 348, Itamaraju - BA
                    </p>
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="font-semibold text-[var(--real-green-dark)] mb-3">Serviços:</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div>⛽ Gasolina, Etanol</div>
                    <div>🥐 Padaria</div>
                    <div>🧼 Lava Rápido</div>
                  </div>
                </div>

                <Button className="w-full bg-[var(--real-green-dark)] hover:bg-[var(--real-green-medium)] text-white py-3 rounded-xl flex items-center justify-center space-x-2 transition-all">
                  <MapPin className="w-5 h-5" />
                  <span>Ver no Google Maps</span>
                </Button>
              </CardContent>
            </Card>

            {/* Card 3: Posto Cumuru */}
            <Card className="bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-[var(--real-green-dark)] rounded-full flex items-center justify-center mr-4">
                    <Fuel className="text-[var(--real-yellow)] text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[var(--real-green-dark)] mb-1">
                      Posto Cumuru
                    </h3>
                  </div>
                </div>
                
                <div className="mb-6">
                  <div className="flex items-start space-x-2 mb-3">
                    <MapPin className="w-5 h-5 text-[var(--real-green-dark)] mt-0.5 flex-shrink-0" />
                    <p className="text-gray-700 font-medium">
                      Rod Prado/Cumuruxatiba, KM 29, 10 - Cumuruxatiba, Prado - BA
                    </p>
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="font-semibold text-[var(--real-green-dark)] mb-3">Serviços:</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div>⛽ Gasolina, Etanol</div>
                    <div>🎣 Loja de Pesca e Conveniência</div>
                  </div>
                </div>

                <Button className="w-full bg-[var(--real-green-dark)] hover:bg-[var(--real-green-medium)] text-white py-3 rounded-xl flex items-center justify-center space-x-2 transition-all">
                  <MapPin className="w-5 h-5" />
                  <span>Ver no Google Maps</span>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-[var(--real-yellow)] via-yellow-300 to-[var(--real-yellow)] text-[var(--real-green-dark)] relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-[var(--real-green-dark)]/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-6 text-center max-w-7xl relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="inline-block mb-6 px-6 py-3 bg-[var(--real-green-dark)]/5 rounded-full border-2 border-[var(--real-green-dark)]/60">
              <span className="font-bold text-sm uppercase tracking-wider">Oferta Especial</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-7xl font-black mb-8 leading-tight">
              Comece a <span className="text-[var(--real-green-dark)]">economizar</span> agora mesmo.
            </h2>
            <p className="text-base sm:text-xl lg:text-2xl mb-12 text-[var(--real-green-dark)]/80 leading-relaxed max-w-3xl mx-auto">
              Baixe o app da Rede Real Center e aproveite todas as vantagens exclusivas que preparamos especialmente para você.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
              <Button className="bg-black hover:bg-gray-800 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl flex items-center space-x-3 sm:space-x-4 transition-all transform hover:scale-105 shadow-lg h-auto w-full sm:w-auto">
                <FaApple className="text-2xl sm:text-3xl" />
                <div className="text-left">
                  <div className="text-xs sm:text-sm opacity-90">Baixar na</div>
                  <div className="font-bold text-base sm:text-lg">App Store</div>
                </div>
              </Button>
              
              <Button className="bg-black hover:bg-gray-800 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl flex items-center space-x-3 sm:space-x-4 transition-all transform hover:scale-105 shadow-lg h-auto w-full sm:w-auto">
                <FaGooglePlay className="text-2xl sm:text-3xl" />
                <div className="text-left">
                  <div className="text-xs sm:text-sm opacity-90">Disponível no</div>
                  <div className="font-bold text-base sm:text-lg">Google Play</div>
                </div>
              </Button>
            </div>
            
            {/* Featured Points - Trust Badges */}
            <div className="mt-12 flex flex-wrap justify-center items-center gap-6 text-[var(--real-green-dark)]">
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 border border-white/20">
                <Shield className="w-4 h-4 text-[var(--real-yellow)]" />
                <span className="font-medium text-white">100% Seguro</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 border border-white/20">
                <Download className="w-4 h-4 text-[var(--real-yellow)]" />
                <span className="font-medium text-white">Baixar Grátis</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 border border-white/20">
                <Smartphone className="w-4 h-4 text-[var(--real-yellow)]" />
                <span className="font-medium text-white">iOS & Android</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-real-green-dark text-white py-12">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src={logoRRC} 
                  alt="Rede Real Center" 
                  className="h-16 w-auto"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const nextEl = e.currentTarget.nextElementSibling as HTMLElement;
                    if (nextEl) nextEl.style.display = 'flex';
                  }}
                />
                <div className="hidden h-16 w-16 bg-[var(--real-yellow)] rounded-lg items-center justify-center">
                  <Fuel className="text-[var(--real-green-dark)] text-2xl" />
                </div>
              </div>
              <p className="text-white/80 leading-relaxed max-w-md">
                A maior rede de postos de combustível do Brasil. Abasteça com qualidade, economize com inteligência.
              </p>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-4">Links Úteis</h3>
              <ul className="space-y-2 text-white/80">
                <li><a href="#" className="hover:text-[var(--real-yellow)] transition-colors">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-[var(--real-yellow)] transition-colors">Política de Privacidade</a></li>
                <li><a href="#" className="hover:text-[var(--real-yellow)] transition-colors">Suporte</a></li>
                <li><a href="#" className="hover:text-[var(--real-yellow)] transition-colors">FAQ</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-4">Siga-nos</h3>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-real-yellow hover:text-[var(--real-green-dark)] transition-all">
                  <FaInstagram />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-real-yellow hover:text-[var(--real-green-dark)] transition-all">
                  <FaFacebook />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-real-yellow hover:text-[var(--real-green-dark)] transition-all">
                  <FaTwitter />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-real-yellow hover:text-[var(--real-green-dark)] transition-all">
                  <FaLinkedin />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/20 pt-8 text-center text-white/60">
            <p>&copy; 2024 Rede Real Center. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
