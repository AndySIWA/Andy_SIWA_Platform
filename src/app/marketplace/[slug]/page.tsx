import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  Calendar,
  CheckCircle,
  Eye,
  FileArchive,
  Globe,
  ShieldCheck,
  ShoppingCart,
  Tag,
  Zap,
} from 'lucide-react'
import {
  getMarketplaceProductBySlug,
  getMarketplaceProducts,
} from '@/sanity/lib/data'
import {
  formatMarketplacePrice,
  getMarketplaceCheckoutUrl,
  getMarketplaceImageUrl,
  safeExternalUrl,
} from '@/lib/marketplace'
import ShareButtons from '@/components/ShareButtons'

export const revalidate = 60

interface MarketplaceProductPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const products = await getMarketplaceProducts()
  return products.map((product) => ({ slug: product.slug.current }))
}

export async function generateMetadata({ params }: MarketplaceProductPageProps) {
  const { slug } = await params
  const product = await getMarketplaceProductBySlug(slug)

  if (!product) return { title: 'Ressource introuvable | Andy SIWA' }

  return {
    title: `${product.title} | Marketplace Andy SIWA`,
    description: product.shortDescription,
    openGraph: {
      title: product.title,
      description: product.shortDescription,
      type: 'website',
      images: [product.imageUrl || '/img/image_4.png'],
    },
  }
}

export default async function MarketplaceProductPage({ params }: MarketplaceProductPageProps) {
  const { slug } = await params
  const product = await getMarketplaceProductBySlug(slug)

  if (!product) {
    notFound()
  }

  const checkoutUrl = getMarketplaceCheckoutUrl(product)
  const previewUrl = safeExternalUrl(product.previewUrl)
  const price = formatMarketplacePrice(product.price, product.currency)
  const paragraphs =
    product.descriptionText
      ?.split(/\n{2,}/)
      .map((paragraph) => paragraph.trim())
      .filter((paragraph) => paragraph.length > 0) ?? []
  const shareUrl = `https://andysiwa.com/marketplace/${product.slug.current}`
  const updatedAt = product.updatedAt
    ? new Date(product.updatedAt).toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : undefined

  return (
    <div className="blog-light">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
        <Link href="/marketplace" className="blog-back mb-6 inline-flex">
          <ArrowLeft className="h-4 w-4" />
          <span>Retour à la marketplace</span>
        </Link>

        <div className="relative mb-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm md:aspect-[21/9]">
          <Image
            src={getMarketplaceImageUrl(product.imageUrl)}
            alt={product.title}
            fill
            priority
            className="object-cover object-[center_30%]"
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
          <span
            className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/90 px-3 py-1 text-[10px] font-mono uppercase tracking-wider backdrop-blur-md"
            style={{ color: product.categoryColor || '#0891b2' }}
          >
            {product.categoryIcon && <span aria-hidden="true">{product.categoryIcon}</span>}
            <span>{product.category}</span>
          </span>
          {product.badge && (
            <span className="absolute right-4 top-4 rounded-full bg-slate-900/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white backdrop-blur-md">
              {product.badge}
            </span>
          )}
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
          <div className="space-y-6">
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h1 className="blog-title text-3xl sm:text-4xl">{product.title}</h1>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
                {product.language && (
                  <span className="blog-meta">
                    <Globe className="h-3.5 w-3.5" />
                    {product.language.toUpperCase()}
                  </span>
                )}
                {typeof product.fileCount === 'number' && product.fileCount > 0 && (
                  <span className="blog-meta">
                    <FileArchive className="h-3.5 w-3.5" />
                    {product.fileCount} fichier{product.fileCount > 1 ? 's' : ''}
                  </span>
                )}
                {updatedAt && (
                  <span className="blog-meta">
                    <Calendar className="h-3.5 w-3.5" />
                    Mis à jour le {updatedAt}
                  </span>
                )}
              </div>

              <p className="text-base leading-relaxed text-slate-600">{product.shortDescription}</p>

              <div className="flex flex-wrap items-center gap-3 rounded-xl bg-slate-50 p-3 lg:hidden">
                <span className="font-display text-xl font-extrabold text-slate-900">{price}</span>
                {checkoutUrl ? (
                  <a
                    href={checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-2 text-xs font-semibold text-white"
                  >
                    <ShoppingCart className="h-3.5 w-3.5" />
                    Acheter sur Chariow
                  </a>
                ) : (
                  <span className="text-xs font-medium text-slate-400">Bientôt disponible</span>
                )}
                {previewUrl && (
                  <a
                    href={previewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Aperçu
                  </a>
                )}
              </div>

              {paragraphs.length > 0 && (
                <div className="space-y-4 border-t border-slate-100 pt-5 text-sm leading-relaxed text-slate-600">
                  {paragraphs.map((paragraph, index) => (
                    <p key={`${product._id}-paragraph-${index}`}>{paragraph}</p>
                  ))}
                </div>
              )}
            </div>

            {product.highlights && product.highlights.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="mb-4 font-display text-lg font-bold text-slate-900">
                  Ce que vous obtenez
                </h2>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {product.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              {product.tags && product.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-3">
                  <Tag className="h-4 w-4 shrink-0 text-cyan-500" />
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <span key={tag} className="blog-tag">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="blog-share">
                <ShareButtons
                  title={product.title}
                  url={shareUrl}
                  label="Partager cette ressource"
                />
              </div>
            </div>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24">
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-slate-400">
                  Prix de la ressource
                </p>
                <p className="font-display text-3xl font-extrabold text-slate-900">{price}</p>
              </div>

              {checkoutUrl ? (
                <a
                  href={checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-14px_rgba(6,182,212,0.9)] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <ShoppingCart className="h-4 w-4" />
                  Acheter sur Chariow
                </a>
              ) : (
                <p className="rounded-xl bg-slate-100 px-4 py-3 text-center text-sm font-medium text-slate-500">
                  Ressource bientôt disponible
                </p>
              )}

              {previewUrl && (
                <a
                  href={previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-cyan-300 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Eye className="h-4 w-4" />
                  Voir un aperçu
                </a>
              )}

              <ul className="space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <Zap className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600" />
                  Téléchargement instantané après paiement
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  Paiement sécurisé par Chariow
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-purple-500" />
                  Contenu élaboré par un ingénieur qualifié
                </li>
              </ul>

              <p className="text-[11px] leading-relaxed text-slate-400">
                Vous serez redirigé vers Chariow pour finaliser l&apos;achat et recevoir vos
                fichiers.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-xs shadow-sm">
              <p className="mb-3 text-[10px] font-mono uppercase tracking-[0.18em] text-slate-400">
                Détails
              </p>
              <dl className="space-y-2">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500">Catégorie</dt>
                  <dd className="text-right font-semibold text-slate-700">{product.category}</dd>
                </div>
                {product.language && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-500">Langue</dt>
                    <dd className="text-right font-semibold text-slate-700">
                      {product.language.toUpperCase()}
                    </dd>
                  </div>
                )}
                {typeof product.fileCount === 'number' && product.fileCount > 0 && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-500">Fichiers</dt>
                    <dd className="text-right font-semibold text-slate-700">{product.fileCount}</dd>
                  </div>
                )}
                {updatedAt && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-500">Mise à jour</dt>
                    <dd className="text-right font-semibold text-slate-700">{updatedAt}</dd>
                  </div>
                )}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
