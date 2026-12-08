import { MapPin, AlertCircle, Shield, X } from "lucide-react";
import { CATEGORY_ICONS } from "../utils/constants";
import { formatRelativeTime, spotsLeft } from "../utils/helpers";

export default function PlanDetailSheet({ plan, onClose, onJoin, isOwnPlan, onDelete }) {
  if (!plan) return null;
  const Icon = CATEGORY_ICONS[plan.category] || MapPin;
  const free = spotsLeft(plan);
  const pct  = (plan.participants / plan.maxParticipants) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" aria-label="Close" onClick={onClose} />
      <div className="plan-dialog relative bg-white w-full sm:max-w-md sm:mx-4 sm:rounded-2xl rounded-t-3xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto border border-[#17151a]/10">
        <div className="sm:hidden flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 bg-[#eeece6] rounded-full" />
        </div>

        {/* Header */}
        <div className="px-6 pt-4 pb-5 border-b border-[#17151a]/10">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#eeece6] rounded-xl flex items-center justify-center">
                <Icon size={18} className="text-[#90216c]" />
              </div>
              <div>
                <h2 className="font-bold text-[#17151a] text-lg leading-tight">{plan.title}</h2>
                <p className="text-sm text-[#17151a]/60">{plan.location?.placeName || 'Selected Location'}</p>
              </div>
            </div>
            <button aria-label="Close" onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#eeece6] transition-colors">
              <X size={16} className="text-[#17151a]/60" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#90216c] rounded-full flex items-center justify-center shadow-xs">
              <span className="text-xs font-semibold text-white">{plan.creator?.initials || 'U'}</span>
            </div>
            <span className="text-sm text-[#17151a] font-medium">{plan.creator?.name || 'Local Host'}</span>
            {plan.creator?.verified && (
              <div className="flex items-center gap-1 px-2 py-0.5 bg-[#eeece6] rounded-full border border-[#90216c]/20">
                <Shield size={11} className="text-[#90216c]" />
                <span className="text-xs font-medium text-[#90216c]">Verified</span>
              </div>
            )}
            {isOwnPlan && (
              <div className="ml-auto px-2 py-0.5 bg-[#eeece6] rounded-full border border-[#17151a]/20">
                <span className="text-xs font-medium text-[#17151a]">Your Plan</span>
              </div>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-5">
          <p className="text-sm text-[#17151a]/80 leading-relaxed">{plan.description}</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#eeece6]/60 rounded-xl p-3 border border-[#17151a]/10">
              <p className="text-xs text-[#17151a]/50 mb-1">When</p>
              <p className="text-sm font-semibold text-[#17151a]">{formatRelativeTime(plan.datetime)}</p>
              <p className="text-xs text-[#17151a]/50">
                {new Date(plan.datetime).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
            <div className="bg-[#eeece6]/60 rounded-xl p-3 border border-[#17151a]/10">
              <p className="text-xs text-[#17151a]/50 mb-1">Distance</p>
              <p className="text-sm font-semibold text-[#17151a]">{plan.distance !== undefined ? `${plan.distance} km` : 'Nearby'}</p>
              <p className="text-xs text-[#17151a]/50">from your location</p>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-xs font-medium text-[#17151a]">
                {plan.participants} joined · {free} spot{free !== 1 ? 's' : ''} left
              </span>
              <span className="text-xs text-[#17151a]/50">{plan.maxParticipants} max</span>
            </div>
            <div className="h-1.5 bg-[#eeece6] rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${pct >= 80 ? 'bg-red-500' : pct >= 50 ? 'bg-[#90216c]' : 'bg-[#17151a]'}`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
          {!isOwnPlan && (
            <div className="flex items-start gap-2 p-3 bg-[#eeece6] rounded-xl border border-[#17151a]/10">
              <AlertCircle size={14} className="text-[#90216c] mt-0.5 flex-shrink-0" />
              <p className="text-xs text-[#17151a]/80 leading-relaxed">
                This meetup is in a <strong>public place</strong>. Be respectful and have fun connecting!
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 pb-6 flex gap-3">
          <button aria-label="Close" onClick={onClose}
            className="flex-1 py-3 rounded-xl border border-[#17151a]/20 text-[#17151a] text-sm font-semibold hover:bg-[#eeece6] transition-colors">
            Close
          </button>
          {isOwnPlan ? (
            <button
              onClick={() => onDelete(plan.id)}
              className="flex-1 py-3 rounded-xl bg-rose-600 text-white text-sm font-semibold hover:bg-rose-700 transition-colors shadow-xs">
              Delete Plan
            </button>
          ) : plan.hasJoined ? (
            <button
                disabled
                className="flex-1 py-3 rounded-xl bg-[#eeece6] text-[#17151a] border border-[#17151a]/20 text-sm font-semibold cursor-default"
              >
                Joined
              </button>
          ) : (
            <button onClick={() => onJoin(plan.id)} disabled={free === 0}
              className="flex-1 py-3 rounded-xl ua-action text-sm font-semibold transition-all shadow-md shadow-[#90216c]/20 disabled:opacity-40 disabled:cursor-not-allowed">
              {free === 0 ? 'Plan Full' : 'Join Plan'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
