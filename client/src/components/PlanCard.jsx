import { ChevronRight, Clock, Users } from "lucide-react";

import { CATEGORY_ICONS } from "../utils/constants";
import { formatRelativeTime, spotsLeft } from "../utils/helpers";

export default function PlanCard({
  plan,
  selected,
  onClick,
  isOwnPlan,
}) {
  const Icon = CATEGORY_ICONS[plan.category] || CATEGORY_ICONS.default;

  const free = spotsLeft(plan);

  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-4 transition-all duration-150 border-b border-[#4A413C]/10 last:border-0
        ${
          selected
            ? "bg-[#EBEFEE]/80 border-l-4 border-l-[#BB6C43]"
            : "bg-white hover:bg-[#EBEFEE]/40"
        }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`mt-0.5 w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors
            ${
              selected
                ? "bg-[#BB6C43] text-white shadow-xs"
                : "bg-[#EBEFEE] text-[#4A413C]/60"
            }`}
        >
          <Icon size={15} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-0.5">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-[#4A413C] text-sm leading-tight">
                {plan.title}
              </span>

              {isOwnPlan && (
                <span className="px-1.5 py-0.5 bg-[#EBEFEE] text-[#BB6C43] text-[11px] font-semibold rounded border border-[#BB6C43]/25">
                  Your Plan
                </span>
              )}
            </div>

            <span className="text-xs text-[#4A413C]/50 flex-shrink-0">
              {plan.distance !== undefined ? `${plan.distance} km` : ''}
            </span>
          </div>

          <p className="text-xs text-[#4A413C]/60 mb-2 truncate">
            {plan.location?.placeName || 'Location'}
          </p>

          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-xs text-[#4A413C]/60">
              <Clock size={11} />
              {formatRelativeTime(plan.datetime)}
            </span>

            <span
              className={`flex items-center gap-1 text-xs font-semibold
                ${
                  free <= 1
                    ? "text-red-500"
                    : free <= 3
                    ? "text-[#BB6C43]"
                    : "text-[#4A413C]"
                }`}
            >
              {free} spot{free !== 1 ? "s" : ""} left
            </span>
          </div>
        </div>

        <ChevronRight
          size={14}
          className={`flex-shrink-0 mt-2 transition-colors ${
            selected ? "text-[#BB6C43]" : "text-[#4A413C]/30"
          }`}
        />
      </div>
    </button>
  );
}
