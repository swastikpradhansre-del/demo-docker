import React from 'react'
import ProductCard from './ProductCard'

const categories = [
  { id: 1, title: 'Prime Originals' },
  { id: 2, title: 'Action' },
  { id: 3, title: 'Comedy' },
  { id: 4, title: 'Family' },
  { id: 5, title: 'Documentaries' },
  { id: 6, title: 'New Releases' },
]

const sampleProducts = [
  {
    id: 1,
    title: 'Modern Adventure Saga',
    price: '3.99',
    image:
      'https://images.unsplash.com/photo-1542204150-71d2b4a31151?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'Space Thriller Series',
    price: '4.99',
    image:
      'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'Mystery Crime Drama',
    price: '2.99',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    title: 'Comedy Night Specials',
    price: '3.49',
    image:
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    title: 'Award Winning Films',
    price: '5.99',
    image:
      'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    title: 'Kids & Family Picks',
    price: '1.99',
    image:
      'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80',
  },
]

export default function Home() {
  return (
    <section className="space-y-10">
      <div className="grid gap-6 lg:grid-cols-[1.7fr,0.9fr]">
        <div className="glass-panel rounded-[2rem] p-6 sm:p-10 shadow-2xl shadow-slate-950/30">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-4 inline-flex rounded-full bg-sky-500/20 px-4 py-2 text-sm font-semibold text-sky-300 ring-1 ring-sky-300/10">
                PRIME VIDEO
              </p>
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Stream the best movies and series, all in one place.
              </h1>
              <p className="mt-5 max-w-xl text-slate-300 sm:text-lg">
                Discover exclusive originals, hit franchises, and family favorites with the PrimeClone experience.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button className="inline-flex items-center justify-center rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-400">
                  Start Watching
                </button>
                <button className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-950/80 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-500">
                  Browse Categories
                </button>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[1.8rem] bg-slate-800/90 p-4 sm:p-6">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.35),_transparent_40%)]" />
              <div className="relative flex flex-col gap-4">
                <div className="aspect-[16/10] overflow-hidden rounded-3xl bg-slate-900">
                  <img
                    src="https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=900&q=80"
                    alt="Featured show"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="space-y-2 text-sm text-slate-300">
                  <p className="text-slate-100 font-semibold">Exclusive Release</p>
                  <p>New episodes drop every Friday — only on PrimeClone.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside className="grid gap-4">
          <div className="glass-panel rounded-[2rem] p-6 text-slate-100 shadow-2xl shadow-slate-950/20">
            <h2 className="text-xl font-semibold">Prime benefits</h2>
            <p className="mt-3 text-slate-300">
              Enjoy ad-free streaming, downloads, and personalized recommendations.
            </p>
            <div className="mt-5 grid gap-3 text-sm text-slate-400 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-950/70 p-4">Offline downloads</div>
              <div className="rounded-3xl bg-slate-950/70 p-4">4K streaming</div>
              <div className="rounded-3xl bg-slate-950/70 p-4">Kids profiles</div>
              <div className="rounded-3xl bg-slate-950/70 p-4">Live sports</div>
            </div>
          </div>

          <div className="glass-panel rounded-[2rem] p-6 text-slate-100 shadow-2xl shadow-slate-950/20">
            <h3 className="text-lg font-semibold">Watch anywhere</h3>
            <p className="mt-3 text-slate-300">
              Stream on mobile, TV, and desktop with the same PrimeClone account.
            </p>
            <div className="mt-5 grid gap-3">
              {['TV', 'Mobile', 'Desktop'].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-3xl bg-slate-950/70 p-4">
                  <div className="h-10 w-10 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-300">{item[0]}</div>
                  <div>
                    <p className="font-medium text-slate-100">{item}</p>
                    <p className="text-xs text-slate-500">Seamless playback across devices</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <div className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-white">Browse categories</h2>
            <p className="text-slate-400">Find the best titles for your next movie night.</p>
          </div>
          <button className="inline-flex items-center rounded-full border border-slate-700 bg-slate-950/80 px-5 py-2 text-sm text-slate-200 hover:border-slate-500">
            See all categories
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <div key={category.id} className="rounded-3xl bg-slate-900/80 p-4 text-center text-sm text-slate-200 backdrop-blur-sm">
              {category.title}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-white">Top picks for you</h2>
            <p className="text-slate-400">Handpicked titles based on trending Prime content.</p>
          </div>
          <button className="rounded-full border border-slate-700 bg-slate-950/80 px-4 py-2 text-sm text-slate-200 hover:border-slate-500">
            View all
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {sampleProducts.map((product) => (
            <ProductCard key={product.id} title={product.title} price={product.price} image={product.image} />
          ))}
        </div>
      </div>
    </section>
  )
}
