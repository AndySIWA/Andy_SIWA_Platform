'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Eye, PackageSearch, Sparkles, X } from 'lucide-react'
import type { MarketplaceProduct } from '@/sanity/lib/data'
import { formatMarketplacePrice, getMarketplaceImageUrl, matchesMarketplaceSearch } from '@/lib/marketplace'
import MarketplaceSearch from './MarketplaceSearch'
import MarketplaceCategoryPills, { ALL_CATEGORIES } from './MarketplaceCategoryPills'
import MarketplaceCard from './MarketplaceCard'
import ProductQuickView from './ProductQuickView'

interface MarketplaceCatalogProps {
  products: MarketplaceProduct[]
  featuredProducts: MarketplaceProduct[]
}

export default function MarketplaceCatalog({
  products,
  featuredProducts,
}: MarketplaceCatalogProps) {
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORIES)
  const [quickViewProduct, setQuickViewProduct] = useState<MarketplaceProduct | null>(null)

  const spotlight = useMemo(() => {
    if (hasActiveFilters || filteredProducts.length < 2) return undefined
    const featuredIds = new Set(featuredProducts.map((product) => product._id))
    return (
      filteredProducts.find((product) => featuredIds.has(product._id)) ??
      filteredProducts.find((product) => product.featured)
    )
  }, [featuredProducts, filteredProducts, hasActiveFilters])

  const gridProducts = useMemo(() => {
    if (!spotlight) return filteredProducts
    return filteredProducts.filter((product) => product._id !== spotlight._id)
  }, [filteredProducts, spotlight])

  const resetFilters = () => {
    setQuery('')
    setSelectedCategory(ALL_CATEGORIES)
  }

  return (
    <div className="space-y-8">
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur-sm sm:p-5">
        <MarketplaceSearch value={query} onChange={setQuery} />
        <MarketplaceCategoryPills
          categories={pillCategories}
          selected={selectedCategory}
          counts={counts}
          totalCount={products.length}
          onSelect={setSelectedCategory}
        />
      </div>

      {spotlight && (
        <section className="overflow-hidden rounded-2xl border border-cyan-200 bg-white shadow-sm">
          <div className="grid md:grid-cols-2">
            <div className="relative min-h-[220px] overflow-hidden bg-slate-100 md:min-h-[320px]">
              <Image
                src={getMarketplaceImageUrl(spotlight.imageUrl)}
                alt={spotlight.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-slate-900/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                À la une
              </span>
            </div>

            <div className="flex flex-col gap-4 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-[10px] font-mono uppercase tracking-wider"
                  style={{ color: spotlight.categoryColor || '#0891b2' }}
                >
                  {spotlight.categoryIcon && <span aria-hidden="true">{spotlight.categoryIcon}</span>}
                  {spotlight.category}
                </span>
                {spotlight.badge && (
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-600">
                    {spotlight.badge}
                  </span>
                )}
              </div>

              <h2 className="font-display text-2xl font-bold leading-tight text-slate-900">
                <Link
                  href={`/marketplace/${spotlight.slug.current}`}
                  className="transition-colors hover:text-cyan-700"
                >
                  {spotlight.title}
                </Link>
              </h2>

              <p className="text-sm leading-relaxed text-slate-600">{spotlight.shortDescription}</p>

              {spotlight.highlights && spotlight.highlights.length > 0 && (
                <ul className="space-y-1.5">
                  {spotlight.highlights.slice(0, 3).map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2 text-xs text-slate-600">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                <span className="font-display text-2xl font-extrabold text-slate-900">
                  {formatMarketplacePrice(spotlight.price, spotlight.currency)}
                </span>
                <Link
                  href={`/marketplace/${spotlight.slug.current}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgba(6,182,212,0.8)] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  Voir la fiche
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setQuickViewProduct(spotlight)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-cyan-300 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Eye className="h-4 w-4" />
                  Aperçu rapide
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      <div>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-cyan-700">
              Catalogue
            </p>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              {hasActiveFilters ? 'Résultats' : 'Toutes les ressources'}
            </h2>
          </div>
          <p className="text-xs font-medium text-slate-500" aria-live="polite">
            {filteredProducts.length} ressource{filteredProducts.length > 1 ? 's' : ''}
            {selectedCategory !== ALL_CATEGORIES ? ` · ${selectedCategory}` : ''}
          </p>
        </div>

        {gridProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {gridProducts.map((product, index) => (
              <MarketplaceCard
                key={product._id}
                product={product}
                onQuickView={setQuickViewProduct}
                priority={!spotlight && index < 4}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 px-6 py-16 text-center">
            <PackageSearch className="mx-auto mb-4 h-12 w-12 text-slate-300" />
            <h3 className="mb-2 font-display text-xl font-bold text-slate-700">
              Aucune ressource trouvée
            </h3>
            <p className="mx-auto mb-5 max-w-md text-sm text-slate-500">
              Aucune ressource ne correspond à votre recherche. Essayez un autre mot-clé ou revenez
              au catalogue complet.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cyan-600"
            >
              <X className="h-4 w-4" />
              Réinitialiser les filtres
            </button>
          </div>
        )}
      </div>

      <ProductQuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  )
}
