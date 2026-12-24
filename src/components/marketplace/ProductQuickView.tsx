'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Check,
  CheckCircle,
  ExternalLink,
  Eye,
  FileArchive,
  Globe,
  Share2,
  ShoppingCart,
  X,
} from 'lucide-react'
import type { MarketplaceProduct } from '@/sanity/lib/data'
import {
  formatMarketplacePrice,
  getMarketplaceCheckoutUrl,
  getMarketplaceImageUrl,
  safeExternalUrl,
} from '@/lib/marketplace'

interface ProductQuickViewProps {
  product: MarketplaceProduct | null
  onClose: () => void
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'

export default function ProductQuickView({ product, onClose }: ProductQuickViewProps) {
  return (
    <AnimatePresence>
      {product && <QuickViewPanel key={product._id} product={product} onClose={onClose} />}
    </AnimatePresence>
  )
}

function QuickViewPanel({
  product,
  onClose,
}: {
  product: MarketplaceProduct
  onClose: () => void
}) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)
  const onCloseRef = useRef(onClose)
  const [shared, setShared] = useState(false)
  const sharedTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const checkoutUrl = getMarketplaceCheckoutUrl(product)
  const previewUrl = safeExternalUrl(product.previewUrl)
  const detailHref = `/marketplace/${product.slug.current}`

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    previousFocus.current = document.activeElement as HTMLElement | null

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) return

      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((element) => element.offsetParent !== null)

      if (focusables.length === 0) {
        event.preventDefault()
        return
      }

      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement

      if (event.shiftKey && (active === first || !panelRef.current.contains(active))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (active === last || !panelRef.current.contains(active))) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      document.removeEventListener('keydown', handleKeyDown)
      window.clearTimeout(focusTimer)
      if (sharedTimer.current) clearTimeout(sharedTimer.current)
      previousFocus.current?.focus?.()
    }
  }, [])

  const handleShare = async () => {
    const url = `${window.location.origin}${detailHref}`

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: product.title, url })
        return
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return
      }
    }

    try {
      await navigator.clipboard.writeText(url)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = url
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }

    setShared(true)
    if (sharedTimer.current) clearTimeout(sharedTimer.current)
    sharedTimer.current = setTimeout(() => setShared(false), 1800)
  }

  if (typeof document === 'undefined') return null

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={() => onCloseRef.current()}
        aria-hidden="true"
      />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`quick-view-title-${product._id}`}
        tabIndex={-1}
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white shadow-[0_32px_80px_-24px_rgba(15,23,42,0.5)] outline-none sm:max-w-3xl sm:rounded-2xl"
      >
        <div className="relative h-44 w-full bg-slate-100 sm:h-56">
          <Image
            src={getMarketplaceImageUrl(product.imageUrl)}
            alt={product.title}
            fill
            priority
            className="object-cover object-[center_30%]"
            sizes="(max-width: 640px) 100vw, 768px"
          />

          <span
            className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/90 px-3 py-1 text-[10px] font-mono uppercase tracking-wider backdrop-blur-md"
            style={{ color: product.categoryColor || '#0891b2' }}
          >
            {product.categoryIcon && <span aria-hidden="true">{product.categoryIcon}</span>}
            <span>{product.category}</span>
          </span>

          <button
            ref={closeRef}
            type="button"
            onClick={() => onCloseRef.current()}
            aria-label="Fermer l'aperçu"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-sm backdrop-blur-md transition-colors hover:bg-white hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
          >
            <X className="h-4 w-4" />
          </button>

          <span className="absolute bottom-4 right-4 rounded-lg bg-emerald-500 px-3 py-1 font-display text-sm font-extrabold text-white shadow-lg">
            {formatMarketplacePrice(product.price, product.currency)}
          </span>
        </div>

        <div className="space-y-5 p-5 sm:p-7">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-slate-500">
              {product.badge && (
                <span className="rounded-full bg-cyan-50 px-2.5 py-1 font-mono uppercase tracking-wider text-cyan-700">
                  {product.badge}
                </span>
              )}
              {product.language && (
                <span className="inline-flex items-center gap-1">
                  <Globe className="h-3.5 w-3.5 text-slate-400" />
                  {product.language.toUpperCase()}
                </span>
              )}
              {typeof product.fileCount === 'number' && product.fileCount > 0 && (
                <span className="inline-flex items-center gap-1">
                  <FileArchive className="h-3.5 w-3.5 text-slate-400" />
                  {product.fileCount} fichier{product.fileCount > 1 ? 's' : ''}
                </span>
              )}
            </div>

            <h2
              id={`quick-view-title-${product._id}`}
              className="font-display text-xl font-bold leading-snug text-slate-900 sm:text-2xl"
            >
              {product.title}
            </h2>

            <p className="text-sm leading-relaxed text-slate-600">{product.shortDescription}</p>
          </div>

          {product.highlights && product.highlights.length > 0 && (
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <p className="mb-2 text-[10px] font-mono uppercase tracking-[0.16em] text-slate-400">
                Ce que vous obtenez
              </p>
              <ul className="space-y-2">
                {product.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2 text-xs text-slate-600">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.tags && product.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {product.tags.map((tag) => (
                <span key={tag} className="blog-tag">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {checkoutUrl ? (
                <a
                  href={checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgba(6,182,212,0.8)] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <ShoppingCart className="h-4 w-4" />
                  Acheter sur Chariow
                </a>
              ) : (
                <Link
                  href={detailHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Voir la fiche <ArrowRight className="h-4 w-4" />
                </Link>
              )}

              {previewUrl && (
                <a
                  href={previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-cyan-300 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Eye className="h-4 w-4" />
                  Aperçu
                </a>
              )}

              <button
                type="button"
                onClick={handleShare}
                aria-label="Partager cette ressource"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-colors hover:border-cyan-300 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {shared ? <Check className="h-4 w-4 text-emerald-600" /> : <Share2 className="h-4 w-4" />}
              </button>
            </div>

            <Link
              href={detailHref}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-700 transition-colors hover:text-cyan-800 hover:gap-2.5"
            >
              Voir la fiche complète
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  )
}
