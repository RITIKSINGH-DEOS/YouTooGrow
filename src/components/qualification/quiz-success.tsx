import { Check } from "lucide-react";
import type { ServiceType } from "@/data/qualification-quiz.data";

interface QuizSuccessProps {
  serviceType: ServiceType;
  displayDate?: string | null;
  displayTime?: string | null;
}

export function QuizSuccess({
  serviceType,
  displayDate,
  displayTime,
}: QuizSuccessProps) {
  const isAudit = serviceType === "channel_audit";

  return (
    <div className="py-8 sm:py-10 text-center space-y-5 animate-in fade-in duration-300 max-w-lg mx-auto">
      <div className="w-14 h-14 rounded-full border-2 border-[#00b67a] bg-[#00b67a]/10 flex items-center justify-center text-[#00b67a] mx-auto shadow-[0_0_24px_rgba(0,182,122,0.28)]">
        <Check className="w-7 h-7 stroke-[2.2]" />
      </div>

      <div className="space-y-2">
        <h3 className="text-3xl sm:text-4xl font-semibold text-[#f7f4ef] tracking-tight">
          Thank You!
        </h3>

        {isAudit ? (
          <>
            <p className="text-base sm:text-lg font-semibold text-[#e6e3dd]">
              Your channel audit request has been received.
            </p>
            <p className="text-xs sm:text-sm text-[#8f8b85] leading-relaxed">
              Our team will review your request and contact you shortly regarding the next steps.
            </p>
          </>
        ) : (
          <>
            <p className="text-base sm:text-lg font-semibold text-[#e6e3dd]">
              Your strategy call has been booked.
            </p>
            {displayDate && displayTime && (
              <div className="pt-1">
                <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#00b67a]/10 border border-[#00b67a]/35 text-xs sm:text-sm font-semibold text-[#34d399]">
                  {displayDate} · {displayTime} (IST)
                </span>
              </div>
            )}
            <p className="text-xs sm:text-sm text-[#8f8b85] leading-relaxed pt-1">
              Our team will call you on your provided phone number.
            </p>
          </>
        )}
      </div>

      <div className="pt-6 space-y-1">
        <p className="text-lg font-semibold text-[#f7f4ef] tracking-tight">YouTooGrow</p>
        <p className="text-xs text-[#7e7a74]">
          {isAudit ? "Identify. Optimize. Grow." : "Let's Grow Together."}
        </p>
      </div>

      <div className="pt-2">
        <p className="text-xs sm:text-sm text-[#cfcac0] font-medium">
          {isAudit
            ? "Excited to dive into your channel and help take it to the top of your "
            : "Excited to work together — looking forward to making you the top name in your "}
          <span className="font-serif italic text-[#ff4d4d] text-sm sm:text-base">
            niche.
          </span>
        </p>
      </div>
    </div>
  );
}
