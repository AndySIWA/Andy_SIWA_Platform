import { defineField, defineType } from 'sanity'

/**
 * Schéma Sanity CMS pour les Produits Numériques de la Marketplace (Chariow).
 * Volontairement léger : la présentation détaillée et l'achat vivent sur la page Chariow.
 */
export default defineType({
  name: 'marketplaceProduct',
  title: 'Produit Marketplace',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Titre du Produit',
      type: 'string',
      validation: (Rule) => Rule.required().min(3).error('Le titre est requis (min 3 caractères)'),
    }),
    defineField({
      name: 'slug',
      title: 'Identifiant URL (Slug)',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required().error('Le slug est obligatoire'),
    }),
    defineField({
      name: 'shortDescription',
      title: 'Courte Description (Carte)',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.required().max(160).error('La courte description est requise (max 160 caractères)'),
    }),
    defineField({
      name: 'highlights',
      title: 'Points Forts (3-5 puces)',
      type: 'array',
      of: [{ type: 'string' }],
      validation: (Rule) => Rule.max(5).error('5 points forts maximum'),
      description: 'Courts arguments affichés dans la QuickView (la description longue vit sur Chariow)',
    }),
    defineField({
      name: 'image',
      title: 'Image de Couverture / Visuel',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    // defineField({
    //   name: 'category',
    //   title: 'Catégorie de Produit',
    //   type: 'reference',
    //   to: [{ type: 'marketplaceCategory' }],
    //   validation: (Rule) => Rule.required().error('La catégorie est obligatoire'),
    // }),
    defineField({
      name: 'tags',
      title: 'Tags / Mots-clés',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
      },
    }),
    defineField({
      name: 'price',
      title: 'Prix',
      type: 'number',
      validation: (Rule) => Rule.required().min(0).error('Le prix doit être positif ou nul'),
    }),
    defineField({
      name: 'currency',
      title: 'Devise',
      type: 'string',
      initialValue: 'XAF',
      options: {
        list: [
          { title: 'Franc CFA (XAF)', value: 'XAF' },
          { title: 'Euro (€ / EUR)', value: 'EUR' },
          { title: 'Dollar ($ / USD)', value: 'USD' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'chariowUrl',
      title: 'Lien Produit Chariow',
      type: 'url',
      description: 'Lien public vers la page du produit sur votre boutique Chariow (source unique : le checkout se fait sur Chariow)',
      validation: (Rule) => Rule.required().uri({ scheme: ['http', 'https'] }).error('Lien Chariow obligatoire'),
    }),
    defineField({
      name: 'previewUrl',
      title: 'Lien Aperçu Gratuit (Optionnel)',
      type: 'url',
      description: 'Lien vers un aperçu gratuit du produit (active le bouton « Aperçu gratuit » dans CombiStore)',
      validation: (Rule) => Rule.uri({ scheme: ['http', 'https'] }),
    }),
    defineField({
      name: 'language',
      title: 'Langue du Contenu',
      type: 'string',
      options: {
        list: [
          { title: 'Français', value: 'fr' },
          { title: 'English', value: 'en' },
        ],
      },
    }),
    defineField({
      name: 'fileCount',
      title: 'Nombre de Fichiers Livrés',
      type: 'number',
      description: 'Affiché dans la QuickView (ex: 1 fichier PDF)',
    }),
    defineField({
      name: 'isPublished',
      title: 'Publié sur la Marketplace',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'featured',
      title: 'Produit Mis en Avant (À la Une)',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'badge',
      title: 'Badge Promotionnel',
      type: 'string',
      options: {
        list: [
          { title: 'Nouveau', value: 'Nouveau' },
          { title: 'Populaire', value: 'Populaire' },
          { title: 'Promo', value: 'Promo' },
          { title: 'Best Seller', value: 'Best Seller' },
          { title: 'Recommandé', value: 'Recommandé' },
        ],
      },
    }),
    defineField({
      name: 'sortOrder',
      title: 'Ordre de Tri',
      type: 'number',
      initialValue: 0,
    }),
    defineField({
      name: 'createdAt',
      title: 'Date de Création',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'updatedAt',
      title: 'Dernière Mise à Jour',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'price',
      currency: 'currency',
      media: 'image',
      published: 'isPublished',
      categoryTitle: 'category.title',
    },
    prepare({ title, subtitle, currency, media, published, categoryTitle }) {
      return {
        title: `${published ? '🟢' : '⚪'} ${title}`,
        subtitle: `${subtitle} ${currency || 'XAF'}${categoryTitle ? ` • ${categoryTitle}` : ''}`,
        media,
      }
    },
  },
})