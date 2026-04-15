export default function Loading() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-[#FEFCF8] via-white to-[#F6F3ED] pt-32 pb-24 md:pt-36 md:pb-28">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto h-8 w-48 animate-pulse rounded-full bg-gold/15" />
          <div className="mx-auto mt-6 h-12 w-72 animate-pulse rounded-lg bg-charcoal/10 md:h-14 md:w-96" />
          <div className="mx-auto mt-4 h-6 w-full max-w-2xl animate-pulse rounded-md bg-charcoal/10" />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-7">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-52 animate-pulse rounded-3xl border border-charcoal/10 bg-white/80"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
