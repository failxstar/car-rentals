import { BOOKING_STEPS } from '../../config/site';

export function BookingProcessSection() {
  return (
    <section id="process" className="py-20 sm:py-24 bg-[#07080A] border-t border-[#262A33]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F2ED] tracking-tight">
            How the Booking Process Works
          </h2>
          <p className="text-[#9A9FA8] mt-3 text-sm sm:text-base leading-relaxed">
            Designed around fast itinerary search followed by direct human verification—no
            unexpected surcharges or unverified auto-confirmations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BOOKING_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl bg-[#111317] border border-[#262A33] p-6 flex flex-col"
            >
              <span className="font-display text-3xl font-semibold text-[#D6B46C] tabular-nums mb-4">
                {item.step}
              </span>
              <h3 className="font-display text-lg font-semibold text-[#F4F2ED] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[#9A9FA8] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
