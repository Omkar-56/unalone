import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Plus, Users, MessageCircle, ArrowRight } from 'lucide-react';

export default function HowItWorks() {
  const navigate = useNavigate();

  const steps = [
    {
      number: '01',
      icon: MapPin,
      title: 'Find Your Location',
      description: 'Enable location access to see all the exciting plans happening around you right now.',
      details: ['Real-time location', 'Adjustable radius', 'Privacy control'],
    },
    {
      number: '02',
      icon: Plus,
      title: 'Create or Join',
      description: 'Either create your own plan by clicking on the map or join existing plans with a simple request.',
      details: ['Quick map creation', 'Detailed form', 'Instant join requests'],
    },
    {
      number: '03',
      icon: Users,
      title: 'Get Approved',
      description: 'Creators review your request and can accept or decline based on their preferences.',
      details: ['Live notifications', 'No spam bots', 'Verified users only'],
    },
    {
      number: '04',
      icon: MessageCircle,
      title: 'Connect & Enjoy',
      description: 'Once accepted, unlock the group chat and start coordinating details with your new friends.',
      details: ['Instant messaging', 'Plan updates', 'Share contact info'],
    },
  ];

  return (
    <section id="how-it-works" className="py-12 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8 bg-[#EBEFEE] scroll-mt-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-[#4A413C]/10 rounded-full text-xs font-semibold text-[#BB6C43] mb-3">
            Simple 4-Step Process
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#4A413C] mb-2 tracking-tight">
            How It Works
          </h2>
          <p className="text-sm sm:text-base text-[#4A413C]/70 max-w-2xl mx-auto">
            Four simple steps to find and create amazing spontaneous experiences.
          </p>
        </div>

        {/* 4 Steps in a single horizontal row on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-5 border border-[#4A413C]/10 shadow-xs hover:shadow-md hover:border-[#BB6C43]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar with Number and Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-[#4A413C] tracking-tight">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#EBEFEE] border border-[#4A413C]/10 flex items-center justify-center text-[#BB6C43]">
                      <Icon size={19} />
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-[#4A413C] mb-1.5">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#4A413C]/70 leading-relaxed mb-4">
                    {step.description}
                  </p>
                </div>

                {/* Details Badges */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#4A413C]/10">
                  {step.details.map((detail, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#EBEFEE] text-[#4A413C] text-[11px] font-semibold rounded-md border border-[#4A413C]/10"
                    >
                      <span className="w-1.5 h-1.5 bg-[#BB6C43] rounded-full" />
                      {detail}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Compact CTA Banner in deep espresso #4A413C with terracotta #BB6C43 button */}
        {/* <div className="mt-8 sm:mt-10 p-5 sm:p-6 bg-[#4A413C] rounded-2xl text-white flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-xl shadow-[#4A413C]/20 border border-white/5">
          <div>
            <h3 className="text-base sm:text-lg font-bold mb-1 text-white">Ready to Start Meeting People?</h3>
            <p className="text-xs sm:text-sm text-[#EBEFEE]/80 max-w-xl">
              Join thousands of users discovering genuine local connections and spontaneous meetups.
            </p>
          </div>
          <button
            onClick={() => navigate('/register')}
            className="flex-shrink-0 px-5 py-2.5 bg-[#BB6C43] hover:bg-[#a65d37] text-white rounded-xl font-bold transition-all text-xs sm:text-sm flex items-center gap-1.5 shadow-md shadow-[#BB6C43]/25"
          >
            Get Started Now
            <ArrowRight size={14} />
          </button>
        </div>*/}
      </div>
    </section>
  );
}
