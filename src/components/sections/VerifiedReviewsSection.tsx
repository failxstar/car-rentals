import { ShieldCheck, Star } from 'lucide-react';
import { VERIFIED_REVIEWS } from '../../data/reviews';

export function VerifiedReviewsSection() {
  const hasVerified = VERIFIED_REVIEWS.length > 0;

  return (
    <section id="reviews" className="py-20 sm:py-24 bg-[#0B0C0F] border-t border-[#262A33]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F2ED] tracking-tight">
              Verified Customer Reviews
            </h2>
            <p className="text-[#9A9FA8] mt-3 text-sm sm:text-base leading-relaxed">
              Only authenticated customer reviews from verified trips or Google Business Profile are
              rendered here.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#111317] border border-[#D6B46C]/30 text-xs text-[#E8D5A3] self-start md:self-auto">
            <ShieldCheck className="w-4 h-4 text-[#D6B46C]" />
            <span>Verified-Only Policy Active</span>
          </div>
        </div>

        {hasVerified ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VERIFIED_REVIEWS.map((rev) => (
              <article
                key={rev.id}
                className="rounded-2xl bg-[#111317] border border-[#262A33] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= rev.rating
                            ? 'text-[#D6B46C] fill-[#D6B46C]'
                            : 'text-[#262A33]'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-[#F4F2ED] leading-relaxed mb-5">"{rev.comment}"</p>
                </div>
                <div className="pt-4 border-t border-[#262A33] flex items-center justify-between text-xs text-[#9A9FA8]">
                  <span>
                    <strong className="text-[#F4F2ED] font-medium">{rev.reviewerName}</strong> ·{' '}
                    {rev.city}
                  </span>
                  <span className="text-[#D6B46C]">{rev.verifiedSource}</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-[#111317] border border-dashed border-[#262A33] p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <h3 className="font-display text-lg font-semibold text-[#F4F2ED]">
                Verified Review Feed Pending Integration
              </h3>
              <p className="text-sm text-[#9A9FA8] leading-relaxed">
                No unverified or placeholder testimonials are displayed in this client demo. Once
                your Google Business Profile or verified post-trip review feed is connected in{' '}
                <code className="px-1.5 py-0.5 rounded bg-[#191C22] text-[#E8D5A3] text-xs">
                  src/data/reviews.ts
                </code>
                , verified ratings and customer feedback render automatically.
              </p>
            </div>
            <div className="px-4 py-3 rounded-xl bg-[#07080A] border border-[#262A33] text-xs text-[#9A9FA8] shrink-0">
              Status: <span className="text-[#E8D5A3] font-medium">Awaiting Verified Feed</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
