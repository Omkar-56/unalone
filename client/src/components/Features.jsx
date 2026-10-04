import React from 'react';
import { MapPin, Clock, Users, Zap, Shield, Trash } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: MapPin,
      title: 'Real-Time Location',
      description: 'Discover plans happening around you with live map integration and distance calculations.',
    },
    {
      icon: Clock,
      title: 'Smart Filtering',
      description: "Filter plans by time (today, soon) or category to find exactly what you're looking for.",
    },
    {
      icon: Users,
      title: 'Join Requests',
      description: 'Send requests to join plans and receive real-time notifications when creators respond.',
    },
    {
      icon: Zap,
      title: 'Quick Creation',
      description: 'Create plans instantly by clicking on the map or using the comprehensive form.',
    },
    {
      icon: Shield,
      title: 'Verified Community',
      description: 'Connect with verified users in safe, public places for genuine meetups.',
    },
    {
      icon: Trash,
      title: 'Delete Plans',
      description: 'Change of plans? Remove plans that are no longer needed and create new ones.',
    },
  ];

  return (
    <section id="features" className="py-12 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#EBEFEE] border border-[#4A413C]/10 rounded-full text-xs font-semibold text-[#BB6C43] mb-3">
            Core Highlights
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#4A413C] mb-2 tracking-tight">
            Everything You Need to Connect
          </h2>
          <p className="text-sm sm:text-base text-[#4A413C]/70 max-w-2xl mx-auto">
            Thoughtful features designed to help you discover and create spontaneous local connections.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="p-5 rounded-2xl border border-[#4A413C]/10 bg-[#EBEFEE]/60 hover:bg-[#EBEFEE] hover:border-[#BB6C43]/40 hover:shadow-md transition-all group"
              >
                <div className="mb-3 inline-flex p-2.5 rounded-xl bg-white border border-[#4A413C]/10 shadow-xs">
                  <Icon size={20} className="text-[#BB6C43] group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-base font-bold text-[#4A413C] mb-1">{feature.title}</h3>
                <p className="text-xs sm:text-sm text-[#4A413C]/70 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
