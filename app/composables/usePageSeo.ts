export function usePageSeo(o: { title: string; description: string; path: string }) {
  const site = useRuntimeConfig().public.siteUrl.replace(/\/$/, '')
  const url = `${site}${o.path}`
  useSeoMeta({ title: o.title, description: o.description, ogTitle: o.title, ogDescription: o.description, ogUrl: url })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}
