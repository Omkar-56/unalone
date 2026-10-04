import { useState, useEffect } from "react";
import { MapPin, X, Loader2, Sparkles } from "lucide-react";
import { CATEGORIES } from "../utils/constants";

export default function CreatePlanModal({ location, onClose, onSubmit, isSubmitting }) {
  const [formData, setFormData] = useState({
    title: location?.suggestedTitle || (location?.placeName ? `Meetup at ${location.placeName}` : ''),
    category: location?.suggestedCategory || 'coffee',
    datetime: '',
    maxParticipants: 4,
    description: '',
  });

  useEffect(() => {
    const oneHourLater = new Date(Date.now() + 60 * 60 * 1000);
    const formatted = oneHourLater.toISOString().slice(0, 16);
    setFormData(prev => ({
      ...prev,
      datetime: formatted,
      category: location?.suggestedCategory || prev.category || 'coffee',
      title: location?.suggestedTitle || prev.title || (location?.placeName ? `Meetup at ${location.placeName}` : ''),
    }));
  }, [location]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...formData, location });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full sm:max-w-lg sm:rounded-2xl rounded-t-3xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto border border-[#4A413C]/10">
        <div className="sm:hidden flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 bg-[#EBEFEE] rounded-full" />
        </div>

        <div className="px-6 pt-4 pb-5 border-b border-[#4A413C]/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#BB6C43] rounded-xl flex items-center justify-center text-white shadow-md shadow-[#BB6C43]/20">
                <MapPin size={20} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#4A413C]">Host a Meetup</h2>
                <p className="text-xs text-[#4A413C]/60">Pick details for your spontaneous plan</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#EBEFEE] transition-colors"
            >
              <X size={16} className="text-[#4A413C]/60" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {/* Venue Card Badge */}
          {location?.placeName && (
            <div className="p-3 bg-[#EBEFEE] rounded-xl border border-[#BB6C43]/25 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#BB6C43] text-white flex items-center justify-center flex-shrink-0 shadow-xs">
                <MapPin size={16} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#BB6C43] bg-white px-1.5 py-0.2 rounded border border-[#BB6C43]/20">
                    Selected Venue
                  </span>
                  {location.isSuggestedVenue && (
                    <span className="text-[10px] text-[#BB6C43] font-semibold flex items-center gap-1">
                      <Sparkles size={11} /> Suggested Spot
                    </span>
                  )}
                </div>
                <p className="text-xs font-bold text-[#4A413C] truncate mt-0.5">{location.placeName}</p>
                <p className="text-[11px] text-[#4A413C]/60 truncate">
                  {location.lat.toFixed(5)}, {location.lng.toFixed(5)}
                </p>
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase text-[#4A413C] mb-1.5 tracking-wider">
              Meetup Title
            </label>
            <input
              type="text"
              required
              maxLength={50}
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Morning Coffee & Co-work"
              className="w-full px-3.5 py-2.5 bg-[#EBEFEE]/50 border border-[#4A413C]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-sm text-[#4A413C] placeholder-[#4A413C]/40 font-medium"
            />
            <p className="text-[11px] text-[#4A413C]/50 mt-1">{formData.title.length}/50</p>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#4A413C] mb-1.5 tracking-wider">
              Category
            </label>
            <div className="grid grid-cols-3 gap-2">
              {CATEGORIES.map(cat => {
                const Icon = cat.icon;
                const isSelected = formData.category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, category: cat.id })}
                    className={`flex flex-col items-center gap-1.5 p-2.5 rounded-xl border transition-all ${
                      isSelected
                        ? 'border-[#BB6C43] bg-[#EBEFEE] text-[#BB6C43] font-bold shadow-xs'
                        : 'border-[#4A413C]/10 bg-white hover:border-[#4A413C]/30 text-[#4A413C]'
                    }`}
                  >
                    <Icon size={18} className={isSelected ? 'text-[#BB6C43]' : 'text-[#4A413C]/60'} />
                    <span className="text-xs font-semibold">{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase text-[#4A413C] mb-1.5 tracking-wider">
                When
              </label>
              <input
                type="datetime-local"
                required
                value={formData.datetime}
                onChange={(e) => setFormData({ ...formData, datetime: e.target.value })}
                className="w-full px-3 py-2 bg-[#EBEFEE]/50 border border-[#4A413C]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs sm:text-sm text-[#4A413C]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#4A413C] mb-1.5 tracking-wider">
                Max Capacity: <span className="text-[#BB6C43]">{formData.maxParticipants} people</span>
              </label>
              <div className="flex items-center gap-2 pt-2">
                <input
                  type="range"
                  min="2"
                  max="15"
                  value={formData.maxParticipants}
                  onChange={(e) => setFormData({ ...formData, maxParticipants: parseInt(e.target.value) })}
                  className="flex-1 h-2 bg-[#EBEFEE] rounded-lg appearance-none cursor-pointer accent-[#BB6C43]"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#4A413C] mb-1.5 tracking-wider">
              Description (Optional)
            </label>
            <textarea
              maxLength={200}
              rows={2}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="What are the plans? e.g., Bringing laptop, open to chats..."
              className="w-full px-3.5 py-2.5 bg-[#EBEFEE]/50 border border-[#4A413C]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs sm:text-sm text-[#4A413C] placeholder-[#4A413C]/40 resize-none"
            />
          </div>

          <div className="flex gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-[#4A413C]/20 text-[#4A413C] text-xs sm:text-sm font-semibold hover:bg-[#EBEFEE] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !formData.title}
              className="flex-1 py-2.5 rounded-xl bg-[#BB6C43] hover:bg-[#a65d37] text-white text-xs sm:text-sm font-semibold transition-all shadow-md shadow-[#BB6C43]/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  <span>Publishing...</span>
                </>
              ) : (
                'Publish Meetup'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
