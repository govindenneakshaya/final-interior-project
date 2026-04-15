import { Star } from "lucide-react";

export default function StarRating({ rating, max = 5, size = 16 }) {
  return (
    <div
      className="flex items-center gap-1 text-gold"
      aria-label={`${rating} out of ${max} stars`}
    >
      {Array.from({ length: max }, (_, idx) => (
        <Star
          key={idx}
          size={size}
          className={idx < rating ? "fill-current" : "text-charcoal/20"}
        />
      ))}
    </div>
  );
}
