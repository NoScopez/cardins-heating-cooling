import { reviews } from "@/lib/site";
import { AnimateIn } from "@/components/AnimateIn";
import { SectionHeading } from "@/components/SectionHeading";
import { StarIcon } from "@/components/icons";

export function ReviewsSection() {
  return (
    <section id="reviews" className="bg-gray-50 py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <SectionHeading
            label="Customer Reviews"
            title="What Our Customers Say"
            description="Real feedback from homeowners and businesses across Northeast Louisiana."
          />
        </AnimateIn>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, i) => (
            <AnimateIn key={review.name} delay={i * 80}>
              <blockquote className="flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex gap-0.5">
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <StarIcon key={j} className="h-5 w-5 text-gold" filled />
                  ))}
                </div>
                <p className="mt-5 flex-1 text-base leading-relaxed text-gray-700">
                  &ldquo;{review.text}&rdquo;
                </p>
                <footer className="mt-6 border-t border-gray-100 pt-5">
                  <cite className="not-italic">
                    <span className="font-bold text-navy">{review.name}</span>
                    <span className="mt-0.5 block text-sm text-gray-500">
                      {review.location}
                    </span>
                  </cite>
                </footer>
              </blockquote>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
