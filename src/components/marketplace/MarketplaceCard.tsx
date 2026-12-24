'use client'

import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle, Eye, ShoppingCart } from 'lucide-react'
import type { MarketplaceProduct } from '@/sanity/lib/data'
import {
  formatMarketplacePrice,
  getMarketplaceCheckoutUrl,
  getMarketplaceImageUrl,
} from '@/lib/marketplace'

interface MarketplaceCardProps {
  product: MarketplaceProduct
  onQuickView: (product: MarketplaceProduct) => void
  priority?: boolean
}

export default function MarketplaceCard({ product, onQuickView, priority }: MarketplaceCardProps) {
  const checkoutUrl = getMarketplaceCheckoutUrl(product)
  const accent = product.categoryColor || '#0891b2'
  const detailHref = `/marketplace/${product.slug.current}`

  return (
    <article className="blog-card rounded-2xl overflow-hidden flex flex-col justify-between group">
      <div>
        <div className="relative h-48 w-full overflow-hidden bg-slate-100">
          <Link
            href={detailHref}
            aria-label={`Découvrir ${product.title}`}
            className="absolute inset-0 block"
          >
            <Image
              src={getMarketplaceImageUrl(product.imageUrl)}
              alt={product.title}
              fill
              priority={priority}
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          </Link>

          <span
            className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-cyan-200 bg-white/90 px-3 py-1 text-[10px] font-mono uppercase tracking-wider backdrop-blur-md"
            style={{ color: accent }}
          >
            {product.categoryIcon && <span aria-hidden="true">{product.categoryIcon}</span>}
            <span>{product.category}</span>
          </span>

          {product.badge && (
            <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-slate-900/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
              {product.badge}
            </span>
          )}

          <span className="pointer-events-none absolute bottom-3 right-3 rounded-lg bg-emerald-500 px-3 py-1 font-display text-sm font-extrabold text-white shadow-lg">
            {formatMarketplacePrice(product.price, product.currency)}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="mb-2 font-display text-lg font-bold leading-snug text-slate-900">
            <Link href={detailHref} className="transition-colors group-hover:text-cyan-600">
              {product.title}
            </Link>
          </h3>

          <p className="line-clamp-2 text-sm leading-relaxed text-slate-600">
            {product.shortDescription}
          </p>

          {product.highlights && product.highlights.length > 0 && (
            <ul className="mt-auto space-y-1.5 border-t border-slate-100 pt-3">
              {product.highlights.slice(0, 2).map((highlight) => (
                <li key={highlight} className="flex items-start gap-2 text-xs text-slate-600">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span className="line-clamp-1">{highlight}</span>
                </li>
              ))}
            </ul>
          )}

          {product.tags && product.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-3">
              {product.tags.slice(0, 2).map((tag) => (
                <span key={tag} className="blog-tag">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 px-5 pb-5 pt-4">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-700 transition-colors hover:text-cyan-800"
        >
          <Eye className="h-3.5 w-3.5" />
          Aperçu rapide
        </button>

        {checkoutUrl ? (
          <a
            href={checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-cyan-600"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            Acheter
          </a>
        ) : (
          <Link
            href={detailHref}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-700 hover:text-cyan-800"
          >
            Voir la fiche
          </Link>
        )}
      </div>
    </article>
  )
}
