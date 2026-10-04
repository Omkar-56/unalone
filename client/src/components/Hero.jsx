import { useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, Zap } from 'lucide-react';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="min-h-[calc(100vh-4rem)] flex items-center py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#EBEFEE] via-white to-[#EBEFEE]">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-[#4A413C]/10 rounded-full shadow-2xs">
              <Zap size={14} className="text-[#BB6C43]" />
              <span className="text-xs font-semibold text-[#4A413C]">Live Meetups Near You</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#4A413C] leading-tight tracking-tight">
              Meet People Near You,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#BB6C43] via-[#A65D37] to-[#8A4B2B]">
                Right Now.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#4A413C]/80 leading-relaxed max-w-lg">
              Find spontaneous meetups happening around you. From cozy coffee chats to park runs,
              discover genuine connections with locals exploring the same interests.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => navigate('/register')}
                className="px-6 py-3 bg-[#BB6C43] hover:bg-[#a65d37] text-white rounded-xl font-bold shadow-md shadow-[#BB6C43]/25 transition-all hover:shadow-lg flex items-center justify-center gap-2 group text-sm sm:text-base"
              >
                Start Exploring
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById('how-it-works');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 border border-[#4A413C]/20 text-[#4A413C] bg-white/60 rounded-xl font-semibold hover:bg-white hover:border-[#BB6C43]/40 transition-colors text-sm sm:text-base"
              >
                How It Works
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-5 border-t border-[#4A413C]/10">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#4A413C]">500+</p>
                <p className="text-xs sm:text-sm text-[#4A413C]/60">Active Plans</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#4A413C]">2K+</p>
                <p className="text-xs sm:text-sm text-[#4A413C]/60">Members</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#4A413C]">50+</p>
                <p className="text-xs sm:text-sm text-[#4A413C]/60">Neighborhoods</p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative h-72 sm:h-80 lg:h-[390px] w-full">
            <div className="absolute inset-0 bg-[#BB6C43]/15 rounded-3xl blur-2xl" />
            <div className="relative h-full bg-white rounded-3xl border border-[#4A413C]/10 shadow-xl flex items-center justify-center overflow-hidden">
              {/* Mock Map Visual */}
              <div className="p-4 sm:p-5 space-y-3 w-full max-w-sm">
                <div className="bg-[#EBEFEE] rounded-xl p-3 shadow-xs border border-[#4A413C]/10">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded-md bg-[#BB6C43] flex items-center justify-center text-white">
                      <MapPin size={14} />
                    </div>
                    <span className="text-xs font-bold text-[#4A413C]">Coffee Near You</span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="h-1.5 bg-white rounded-full" />
                    <div className="h-1.5 bg-white rounded-full w-5/6" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="bg-[#EBEFEE] rounded-xl p-2.5 shadow-xs border border-[#4A413C]/10">
                    <div className="w-6 h-6 bg-[#BB6C43]/15 text-[#BB6C43] rounded-lg mb-1.5 flex items-center justify-center text-xs">☕</div>
                    <div className="text-[11px] font-bold text-[#4A413C]">Morning Coffee</div>
                    <div className="text-[10px] text-[#4A413C]/60">0.4 km away</div>
                  </div>
                  <div className="bg-[#EBEFEE] rounded-xl p-2.5 shadow-xs border border-[#4A413C]/10">
                    <div className="w-6 h-6 bg-[#4A413C]/10 text-[#4A413C] rounded-lg mb-1.5 flex items-center justify-center text-xs">🌳</div>
                    <div className="text-[11px] font-bold text-[#4A413C]">Park Run</div>
                    <div className="text-[10px] text-[#4A413C]/60">0.8 km away</div>
                  </div>
                </div>

                <div className="bg-[#EBEFEE] rounded-xl p-2.5 shadow-xs border border-[#4A413C]/10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 bg-[#BB6C43]/15 text-[#BB6C43] rounded-full flex items-center justify-center text-[10px]">🍽️</div>
                      <span className="text-xs font-bold text-[#4A413C]">Dinner Group</span>
                    </div>
                    <span className="text-[10px] bg-[#BB6C43] text-white px-2 py-0.5 rounded-full font-bold">2 spots left</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
