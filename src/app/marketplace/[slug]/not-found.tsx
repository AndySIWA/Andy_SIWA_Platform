import Link from 'next/link'
import { ArrowLeft, PackageSearch } from 'lucide-react'

export default function MarketplaceProductNotFound() {
  return (
    <div className="blog-light">
      <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600">
          <PackageSearch className="h-8 w-8" />
        </div>

        <p className="mb-2 text-[10px] font-mono uppercase tracking-[0.18em] text-cyan-700">
          Erreur 404
        </p>
        <h1 className="mb-3 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
          Ressource introuvable
        </h1>
        <p className="mb-8 max-w-md text-sm leading-relaxed text-slate-600">
          Cette ressource n&apos;existe pas ou n&apos;est plus disponible sur la Marketplace.
          Parcourez le catalogue pour découvrir les autres produits.
        </p>

        <Link href="/marketplace" className="blog-back">
          <ArrowLeft className="h-4 w-4" />
          <span>Retour à la marketplace</span>
        </Link>
      </div>
    </div>
  )
}
