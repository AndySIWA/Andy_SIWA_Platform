import React from 'react'
import { ExternalLink, ShieldCheck, ShoppingBag, Sparkles, Zap } from 'lucide-react'

import MarketplaceCatalog from '@/components/marketplace/MarketplaceCatalog'

export const revalidate = 60

export const metadata = {
  title: 'Marketplace Produit & Outils Digitaux | Andy SIWA',
  description:
    'Achetez en ligne mes notes de calcul Excel HTA/BT, guides pratiques domotiques et packs de symboles CAD. Paiement sécurisé via Chariow.',
}

export default async function MarketplacePage() {
  const [products, categories, featuredProducts] = await Promise.all([
    getMarketplaceProducts(),
    getFeaturedMarketplaceProducts(),
  ])

  return (
    <div className="blog-light">
      <div className="blog-hero py-16 md:py-24 relative">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <div className="blog-badge">
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Marketplace</span>
              </div>
              <div
                className="blog-badge"
                style={{
                  background: 'rgba(99, 102, 241, 0.08)',
                  color: '#6366f1',
                  borderColor: 'rgba(99, 102, 241, 0.2)',
                }}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Ressources prêtes à l&apos;emploi</span>
              </div>
            </div>

            <h1 className="blog-title text-4xl sm:text-5xl md:text-6xl">
              Marketplace <span className="blog-gradient-text">d&apos;Ingénierie</span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Modèles Excel de bilan de puissance, guides de raccordement domotique et
              bibliothèques de schémas CAD. Chaque ressource est issue de dossiers techniques réels
              et disponible immédiatement via un paiement sécurisé{' '}
              <strong className="text-slate-800">Chariow</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-2 text-sm text-slate-500">
              <span className="blog-meta">{products.length} ressources</span>
              <span className="blog-meta">{categories.length} catégories</span>
              <span className="blog-meta">
                <ShieldCheck className="h-4 w-4" />
                Paiement sécurisé
              </span>
            </div>
          </div>
        </div>

        <div className="blog-deco-dot" style={{ top: '25%', right: '12%' }}></div>
        <div
          className="blog-deco-dot"
          style={{ top: '65%', right: '6%', background: '#8b5cf6' }}
        ></div>
        <div
          className="blog-deco-line"
          style={{ top: '38%', right: '18%', transform: 'rotate(-15deg)' }}
        ></div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="mb-10 grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 text-xs text-slate-600 shadow-sm sm:grid-cols-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">Téléchargement Instantané</p>
              <p className="text-slate-500">Accès immédiat après paiement Chariow</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">Contenus Conformes NFC</p>
              <p className="text-slate-500">Élaborés par un ingénieur qualifié</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
              <ExternalLink className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">Paiement Sécurisé Chariow</p>
              <p className="text-slate-500">Cartes bancaires, Mobile Money</p>
            </div>
          </div>
        </div>

        <MarketplaceCatalog
          products={products}
          categories={categories}
          featuredProducts={featuredProducts}
        />
      </div>
    </div>
  )
}
