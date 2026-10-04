import React, { useState } from 'react';
import {
  MapPin,
  Coffee,
  Trees,
  Utensils,
  Dumbbell,
  Users,
  Clock,
  Search,
  CheckCircle2,
  Calendar,
  Layers,
  ArrowRight,
} from 'lucide-react';

export default function Screenshots() {
  const [activeTab, setActiveTab] = useState('explore');

  const tabs = [
    {
      id: 'explore',
      label: 'Explore Map',
      description: 'Discover active hangouts and meetups around your current location.',
      badge: 'Live Map',
    },
    {
      id: 'create',
      label: 'Create Meetup',
      description: 'Pin a spot, set the capacity, and invite locals in just a few clicks.',
      badge: 'Quick Post',
    },
    {
      id: 'details',
      label: 'Plan & Join',
      description: 'Check attendee spots, host details, and join plans instantly.',
      badge: 'Community',
    },
  ];

  return (
    <section id="screenshots" className="py-12 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8 bg-[#EBEFEE] border-t border-[#4A413C]/10 scroll-mt-16">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-[#4A413C]/10 rounded-full text-[#BB6C43] text-xs font-semibold uppercase tracking-wider mb-2.5">
            <Layers size={13} />
            Product Showcase
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#4A413C] mb-2 tracking-tight">
            See Unalone in Action
          </h2>
          {/* <p className="text-sm sm:text-base text-[#4A413C]/70 max-w-xl mx-auto">
            A frictionless interface designed for spontaneous discovery and real-world connection.
          </p>*/}
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm transition-all duration-150 flex items-center gap-2 ${
                  isActive
                    ? 'bg-[#BB6C43] text-white shadow-md shadow-[#BB6C43]/20'
                    : 'bg-white text-[#4A413C] hover:bg-white/80 border border-[#4A413C]/10'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-[#EBEFEE] text-[#4A413C]'
                  }`}
                >
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* App Frame Showcase */}
        <div className="relative mx-auto max-w-4xl rounded-2xl border border-[#4A413C]/10 bg-white p-2 sm:p-3 shadow-xl shadow-[#4A413C]/5">
          {/* Browser Window Header */}
          <div className="rounded-xl bg-white border border-[#4A413C]/10 shadow-xs overflow-hidden">
            <div className="bg-[#EBEFEE] border-b border-[#4A413C]/10 px-3 py-2 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#BB6C43]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#4A413C]/40" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#4A413C]/20" />
              </div>

              {/* Fake address bar */}
              <div className="hidden sm:flex items-center gap-1.5 bg-white border border-[#4A413C]/10 rounded-md px-3 py-0.5 text-xs text-[#4A413C]/70 w-64 justify-center">
                <span className="text-[#4A413C]/40">https://</span>
                <span className="font-semibold text-[#4A413C]">unalone.app</span>
                <span className="text-[#BB6C43] font-bold">/{activeTab}</span>
              </div>

              <div className="text-[11px] text-[#4A413C]/50 font-medium hidden sm:block">
                Live Preview
              </div>
            </div>

            {/* Screen Content Showcase */}
            <div className="bg-[#EBEFEE]/50 min-h-[340px] sm:min-h-[360px] p-3 sm:p-4">
              {/* TAB 1: Explore Map */}
              {activeTab === 'explore' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 h-full">
                  {/* Left Sidebar Mock */}
                  <div className="md:col-span-5 bg-white rounded-xl border border-[#4A413C]/10 p-3 shadow-2xs flex flex-col justify-between space-y-3">
                    <div>
                      {/* Search Bar */}
                      <div className="relative mb-2">
                        <Search size={14} className="absolute left-2.5 top-2 text-[#4A413C]/40" />
                        <div className="w-full pl-8 pr-2.5 py-1.5 bg-[#EBEFEE]/60 border border-[#4A413C]/10 rounded-lg text-[11px] text-[#4A413C]">
                          Search nearby coffee, parks...
                        </div>
                      </div>

                      {/* Filters */}
                      <div className="flex gap-1 mb-3 overflow-x-auto pb-0.5 text-[11px]">
                        <span className="px-2 py-0.5 bg-[#BB6C43] text-white rounded-full font-bold">
                          All
                        </span>
                        <span className="px-2 py-0.5 bg-[#EBEFEE] text-[#4A413C] rounded-full font-medium border border-[#4A413C]/10">
                          ☕ Coffee
                        </span>
                        <span className="px-2 py-0.5 bg-[#EBEFEE] text-[#4A413C] rounded-full font-medium border border-[#4A413C]/10">
                          🌳 Outdoor
                        </span>
                        <span className="px-2 py-0.5 bg-[#EBEFEE] text-[#4A413C] rounded-full border border-[#4A413C]/10">
                          ⚡ Soon
                        </span>
                      </div>

                      {/* Plan Cards */}
                      <div className="space-y-2">
                        <div className="p-2.5 rounded-xl border border-[#BB6C43]/40 bg-[#EBEFEE]/60">
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-lg bg-[#BB6C43] text-white flex items-center justify-center">
                                <Coffee size={13} />
                              </div>
                              <div>
                                <h4 className="text-xs font-bold text-[#4A413C] leading-tight">
                                  Morning Espresso & Co-work
                                </h4>
                                <p className="text-[10px] text-[#4A413C]/60">Artisan Cafe • 0.4 km away</p>
                              </div>
                            </div>
                            <span className="text-[9px] bg-[#BB6C43]/15 text-[#BB6C43] font-bold px-1.5 py-0.5 rounded-full">
                              2 spots left
                            </span>
                          </div>
                          <div className="flex items-center gap-3 mt-1.5 text-[10px] text-[#4A413C]/60">
                            <span className="flex items-center gap-1">
                              <Clock size={11} /> Today at 10:30 AM
                            </span>
                            <span className="flex items-center gap-1">
                              <Users size={11} /> 3 attending
                            </span>
                          </div>
                        </div>

                        <div className="p-2.5 rounded-xl border border-[#4A413C]/10 bg-white hover:bg-[#EBEFEE]/30 transition-colors">
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-lg bg-[#4A413C] text-white flex items-center justify-center">
                                <Trees size={13} />
                              </div>
                              <div>
                                <h4 className="text-xs font-bold text-[#4A413C] leading-tight">
                                  Sunset Park Run & Stretch
                                </h4>
                                <p className="text-[10px] text-[#4A413C]/60">Central Meadow • 1.2 km away</p>
                              </div>
                            </div>
                            <span className="text-[9px] bg-[#4A413C]/10 text-[#4A413C] font-bold px-1.5 py-0.5 rounded-full">
                              1 spot left
                            </span>
                          </div>
                          <div className="flex items-center gap-3 mt-1.5 text-[10px] text-[#4A413C]/60">
                            <span className="flex items-center gap-1">
                              <Clock size={11} /> Today at 6:00 PM
                            </span>
                            <span className="flex items-center gap-1">
                              <Users size={11} /> 4 attending
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-1.5 border-t border-[#4A413C]/10 flex items-center justify-between text-[11px] text-[#4A413C]/60">
                      <span>Showing 8 plans within 5 km</span>
                      <span className="text-[#BB6C43] font-bold cursor-pointer hover:underline">Adjust Radius</span>
                    </div>
                  </div>

                  {/* Right Map Canvas Mock */}
                  <div className="md:col-span-7 bg-[#EBEFEE] rounded-xl relative overflow-hidden min-h-[250px] border border-[#4A413C]/10 flex items-center justify-center">
                    <div className="absolute inset-0 bg-[radial-gradient(#4A413C_1px,transparent_1px)] [background-size:18px_18px] opacity-10" />

                    <div className="absolute top-1/2 left-0 right-0 h-3 bg-white/80 -rotate-12 border-y border-[#4A413C]/10" />
                    <div className="absolute top-0 bottom-0 left-1/3 w-3 bg-white/80 rotate-45 border-x border-[#4A413C]/10" />
                    <div className="absolute top-0 bottom-0 right-1/4 w-3 bg-white/80 -rotate-6 border-x border-[#4A413C]/10" />

                    {/* User Location Pulse */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                      <div className="w-12 h-12 bg-[#BB6C43]/20 rounded-full animate-ping" />
                      <div className="absolute w-4 h-4 bg-[#BB6C43] rounded-full border-2 border-white shadow-md flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-white rounded-full" />
                      </div>
                      <span className="absolute top-5 text-[9px] font-bold bg-[#4A413C] text-white px-1.5 py-0.5 rounded shadow">
                        You
                      </span>
                    </div>

                    {/* Marker 1: Coffee */}
                    <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 cursor-pointer">
                      <div className="w-7 h-7 rounded-full bg-[#BB6C43] text-white shadow-md flex items-center justify-center border border-white">
                        <Coffee size={12} />
                      </div>
                      <div className="absolute top-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white text-[#4A413C] text-[9px] font-bold px-1.5 py-0.5 rounded-md shadow-sm border border-[#4A413C]/10">
                        Espresso (2 spots)
                      </div>
                    </div>

                    {/* Marker 2: Outdoor */}
                    <div className="absolute bottom-1/4 right-1/3 -translate-x-1/2 -translate-y-1/2 cursor-pointer">
                      <div className="w-7 h-7 rounded-full bg-[#4A413C] text-white shadow-md flex items-center justify-center border border-white">
                        <Trees size={12} />
                      </div>
                      <div className="absolute top-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white text-[#4A413C] text-[9px] font-bold px-1.5 py-0.5 rounded-md shadow-sm border border-[#4A413C]/10">
                        Park Run (1 spot)
                      </div>
                    </div>

                    {/* Marker 3: Food */}
                    <div className="absolute top-1/4 right-1/5 -translate-x-1/2 -translate-y-1/2 cursor-pointer">
                      <div className="w-7 h-7 rounded-full bg-[#BB6C43] text-white shadow-md flex items-center justify-center border border-white">
                        <Utensils size={12} />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: Create Meetup Form */}
              {activeTab === 'create' && (
                <div className="max-w-xl mx-auto bg-white rounded-xl border border-[#4A413C]/10 p-4 sm:p-5 shadow-xs">
                  <div className="flex items-center justify-between pb-3 border-b border-[#4A413C]/10 mb-3.5">
                    <div>
                      <h3 className="text-sm font-bold text-[#4A413C]">Create a New Meetup</h3>
                      <p className="text-[11px] text-[#4A413C]/60">Pick a spot on the map or type an address</p>
                    </div>
                    <div className="p-1.5 bg-[#EBEFEE] text-[#BB6C43] rounded-lg">
                      <MapPin size={16} />
                    </div>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="block font-bold text-[#4A413C] mb-1 text-[11px]">Meetup Title</label>
                      <input
                        type="text"
                        readOnly
                        value="Spontaneous Afternoon Ramen & Boba"
                        className="w-full px-2.5 py-1.5 bg-[#EBEFEE]/50 border border-[#4A413C]/10 rounded-lg text-[#4A413C] font-semibold text-xs"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-[#4A413C] mb-1 text-[11px]">Category</label>
                      <div className="grid grid-cols-4 gap-1.5">
                        <div className="p-1.5 bg-[#EBEFEE] border border-[#BB6C43] rounded-lg flex items-center gap-1 text-[#BB6C43] font-bold justify-center text-[11px]">
                          <Utensils size={12} /> Food
                        </div>
                        <div className="p-1.5 bg-[#EBEFEE]/40 border border-[#4A413C]/10 rounded-lg flex items-center gap-1 text-[#4A413C]/70 justify-center text-[11px]">
                          <Coffee size={12} /> Coffee
                        </div>
                        <div className="p-1.5 bg-[#EBEFEE]/40 border border-[#4A413C]/10 rounded-lg flex items-center gap-1 text-[#4A413C]/70 justify-center text-[11px]">
                          <Trees size={12} /> Outdoor
                        </div>
                        <div className="p-1.5 bg-[#EBEFEE]/40 border border-[#4A413C]/10 rounded-lg flex items-center gap-1 text-[#4A413C]/70 justify-center text-[11px]">
                          <Dumbbell size={12} /> Fitness
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block font-bold text-[#4A413C] mb-1 text-[11px]">Meet Time</label>
                        <div className="px-2.5 py-1.5 bg-[#EBEFEE]/50 border border-[#4A413C]/10 rounded-lg text-[#4A413C] flex items-center gap-1.5 text-xs">
                          <Clock size={13} className="text-[#4A413C]/50" />
                          <span>Today at 7:00 PM</span>
                        </div>
                      </div>
                      <div>
                        <label className="block font-bold text-[#4A413C] mb-1 text-[11px]">Max Participants</label>
                        <div className="px-2.5 py-1.5 bg-[#EBEFEE]/50 border border-[#4A413C]/10 rounded-lg text-[#4A413C] flex items-center gap-1.5 text-xs">
                          <Users size={13} className="text-[#4A413C]/50" />
                          <span>4 people max</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-[#4A413C] mb-1 text-[11px]">Meeting Location</label>
                      <div className="px-2.5 py-1.5 bg-[#EBEFEE]/50 border border-[#4A413C]/10 rounded-lg text-[#4A413C] flex items-center gap-1.5 text-xs">
                        <MapPin size={13} className="text-[#BB6C43]" />
                        <span>Ichiran Ramen, 132 W 31st St (Pinned)</span>
                      </div>
                    </div>

                    <div className="pt-2 flex justify-end gap-2">
                      <button className="px-3 py-1.5 border border-[#4A413C]/20 text-[#4A413C] rounded-lg font-medium text-xs hover:bg-[#EBEFEE]">
                        Cancel
                      </button>
                      <button className="px-4 py-1.5 bg-[#BB6C43] text-white rounded-lg font-bold text-xs shadow-sm hover:bg-[#a65d37] flex items-center gap-1">
                        Publish Plan <ArrowRight size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: Plan Details & Joining */}
              {activeTab === 'details' && (
                <div className="max-w-xl mx-auto bg-white rounded-xl border border-[#4A413C]/10 p-4 sm:p-5 shadow-xs">
                  <div className="flex items-start justify-between pb-3 border-b border-[#4A413C]/10">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 bg-[#EBEFEE] text-[#BB6C43] border border-[#BB6C43]/20 rounded-full text-[10px] font-bold">
                          Coffee & Work
                        </span>
                        <span className="text-[11px] text-[#4A413C]/50">0.8 km away</span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-[#4A413C]">
                        Weekend Casual Coding & Coffee
                      </h3>
                      <p className="text-[11px] text-[#4A413C]/60 mt-0.5 flex items-center gap-1">
                        <MapPin size={12} className="text-[#4A413C]/40" />
                        Daily Grind Roasters, Main St.
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] font-bold text-[#BB6C43] bg-[#EBEFEE] px-2 py-0.5 rounded-full border border-[#BB6C43]/30">
                        2 Spots Left
                      </div>
                      <span className="text-[10px] text-[#4A413C]/50 block mt-0.5">Capacity: 4</span>
                    </div>
                  </div>

                  {/* Host info */}
                  <div className="my-3 p-2.5 bg-[#EBEFEE]/50 rounded-xl border border-[#4A413C]/10 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[#BB6C43] text-white font-bold text-[11px] flex items-center justify-center">
                        JD
                      </div>
                      <div>
                        <div className="flex items-center gap-1 text-xs font-bold text-[#4A413C]">
                          John Doe
                          <CheckCircle2 size={12} className="text-[#BB6C43]" />
                        </div>
                        <span className="text-[10px] text-[#4A413C]/60">Verified Member • Host</span>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold text-[#4A413C] bg-white px-2 py-0.5 rounded-md border border-[#4A413C]/10">
                      Starts in 45m
                    </span>
                  </div>

                  {/* Attendees */}
                  <div className="space-y-1.5 mb-3.5">
                    <h4 className="text-[11px] font-bold text-[#4A413C]">Attendees (2/4)</h4>
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-1.5">
                        <div className="w-6 h-6 rounded-full bg-[#4A413C] text-white text-[9px] font-bold flex items-center justify-center border border-white">
                          JD
                        </div>
                        <div className="w-6 h-6 rounded-full bg-[#BB6C43] text-white text-[9px] font-bold flex items-center justify-center border border-white">
                          AL
                        </div>
                      </div>
                      <span className="text-[11px] text-[#4A413C]/60">John and Alex are going</span>
                    </div>
                  </div>

                  {/* Join Action CTA */}
                  <div className="pt-2.5 border-t border-[#4A413C]/10 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[11px] text-[#4A413C]/60">
                      <Calendar size={13} className="text-[#4A413C]/40" />
                      <span>Today • 4:00 PM – 6:00 PM</span>
                    </div>
                    <button className="px-4 py-1.5 bg-[#BB6C43] text-white rounded-lg text-xs font-bold hover:bg-[#a65d37] transition shadow-xs flex items-center gap-1.5">
                      Join Plan
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Highlight Summary under screenshots */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3 text-center">
          <div className="p-3 rounded-xl bg-white border border-[#4A413C]/10 shadow-xs">
            <h4 className="font-bold text-[#4A413C] text-xs sm:text-sm mb-0.5">Live Map Navigation</h4>
            <p className="text-[11px] text-[#4A413C]/70">Dynamic Mapbox integration with precise distance calculation.</p>
          </div>
          <div className="p-3 rounded-xl bg-white border border-[#4A413C]/10 shadow-xs">
            <h4 className="font-bold text-[#4A413C] text-xs sm:text-sm mb-0.5">Map Click Creation</h4>
            <p className="text-[11px] text-[#4A413C]/70">Click anywhere on the map to place a pin and create a meetup.</p>
          </div>
          <div className="p-3 rounded-xl bg-white border border-[#4A413C]/10 shadow-xs">
            <h4 className="font-bold text-[#4A413C] text-xs sm:text-sm mb-0.5">Instant Participation</h4>
            <p className="text-[11px] text-[#4A413C]/70">Real-time attendance tracking with participant limits and spots.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
