import React from 'react'

export default function ProductCard({ title, price, image }) {
  return (
    <article className="group overflow-hidden rounded-3xl bg-slate-900 shadow-xl shadow-slate-950/30 transition hover:-translate-y-1 hover:shadow-sky-500/20">
      <div className="aspect-[4/3] overflow-hidden bg-slate-800">
        {image ? (
          <img src={image} alt={title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-500">No image</div>
        )}
      </div>
      <div className="space-y-3 p-4">
        <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
        <p className="text-sm text-slate-400">Available to stream now.</p>
        <div className="flex items-center justify-between text-sm font-semibold text-sky-300">
          <span>${price}</span>
          <button className="rounded-full bg-slate-800 px-3 py-1 text-slate-200 transition hover:bg-slate-700">
            Watch
          </button>
        </div>
      </div>
    </article>
  )
}
