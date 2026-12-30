export default function Loading() {
  return (
    <div className="min-h-screen bg-parchment text-olive-950" aria-busy="true" aria-label="Loading page">
      {/* Header skeleton */}
      <div className="fixed inset-x-0 top-0 z-40 border-b border-cream/15 bg-[#14120d]/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="skeleton-dark h-5 w-28 rounded-xs" />
          <div className="hidden items-center gap-7 md:flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="skeleton-dark h-3 w-16 rounded-xs" />
            ))}
          </div>
          <div className="skeleton-dark h-8 w-20 rounded-xs" />
        </div>
      </div>

      {/* Hero skeleton */}
      <section className="relative flex min-h-[92vh] flex-col justify-between bg-obsidian pt-16 lg:min-h-screen">
        <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid w-full items-center gap-10 lg:grid-cols-12">
            <div className="hidden lg:col-span-6 lg:block">
              <div className="skeleton-dark aspect-[4/3] w-full" />
            </div>
            <div className="space-y-5 lg:col-span-6 lg:pl-8 xl:pl-12">
              <div className="skeleton-dark h-3 w-52" />
              <div className="space-y-3 pt-2">
                <div className="skeleton-dark h-11 w-full max-w-md" />
                <div className="skeleton-dark h-11 w-4/5 max-w-sm" />
              </div>
              <div className="space-y-2 pt-1">
                <div className="skeleton-dark h-4 w-full max-w-lg" />
                <div className="skeleton-dark h-4 w-3/4 max-w-md" />
              </div>
              <div className="flex gap-3.5 pt-3">
                <div className="skeleton-dark h-11 w-40" />
                <div className="skeleton-dark h-11 w-40" />
              </div>
              <div className="grid grid-cols-2 gap-4 border-t border-cream/15 pt-5 sm:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="space-y-2">
                    <div className="skeleton-dark h-2.5 w-12" />
                    <div className="skeleton-dark h-3.5 w-20" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 6-commodity index bar skeleton */}
        <div className="border-t border-cream/15 bg-[#14120d]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-cream/10 sm:grid-cols-3 lg:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-2 px-4 py-3.5">
                <div className="skeleton-dark h-2.5 w-20" />
                <div className="skeleton-dark h-3.5 w-24" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Catalog skeleton */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-end gap-6 border-b border-olive-200 pb-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <div className="skeleton-light h-3 w-28" />
            <div className="skeleton-light h-9 w-72" />
          </div>
          <div className="space-y-2 lg:col-span-5">
            <div className="skeleton-light h-3.5 w-full" />
            <div className="skeleton-light h-3.5 w-4/5" />
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="border border-olive-200 bg-white">
              <div className="skeleton-dark aspect-[4/3] w-full" />
              <div className="space-y-4 p-6">
                <div className="skeleton-light h-6 w-40" />
                <div className="skeleton-light h-3 w-28" />
                <div className="space-y-2">
                  <div className="skeleton-light h-3.5 w-full" />
                  <div className="skeleton-light h-3.5 w-5/6" />
                </div>
                <div className="grid grid-cols-2 gap-4 border-t border-olive-200 pt-4">
                  <div className="skeleton-light h-8 w-full" />
                  <div className="skeleton-light h-8 w-full" />
                </div>
                <div className="flex justify-between border-t border-olive-200 pt-4">
                  <div className="skeleton-light h-4 w-24" />
                  <div className="skeleton-light h-4 w-16" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Origin split skeleton */}
      <section className="border-y border-olive-200 bg-cream py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="skeleton-dark aspect-[4/3] lg:col-span-5" />
          <div className="space-y-4 lg:col-span-7">
            <div className="skeleton-light h-3 w-28" />
            <div className="skeleton-light h-9 w-3/4" />
            <div className="skeleton-light h-4 w-full" />
            <div className="skeleton-light h-4 w-5/6" />
          </div>
        </div>
      </section>

      {/* Export routes globe skeleton */}
      <section className="bg-espresso py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="flex h-[360px] items-center justify-center border border-cream/10 bg-[#191c14] lg:col-span-7">
            <div className="skeleton-dark h-56 w-56 rounded-full opacity-70" />
          </div>
          <div className="space-y-4 lg:col-span-5">
            <div className="skeleton-dark h-3 w-24" />
            <div className="skeleton-dark h-8 w-52" />
            <div className="space-y-3 pt-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="skeleton-dark h-8 w-full" />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
