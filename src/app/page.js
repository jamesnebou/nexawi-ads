import { headers } from 'next/headers'
import PaginaPronta from '@/components/PaginaPronta'
import html from '@/paginas/inicio'
import GeneratedLandingPage from '@/components/lp-generator/GeneratedLandingPage'
import LpTrackingScripts from '@/components/lp-generator/LpTrackingScripts'
import { getLpByCustomDomain } from '@/lib/lp-custom-domain'

export const dynamic = 'force-dynamic'

export async function generateMetadata() {
  const host = String((await headers()).get('host') || '').toLowerCase().split(':')[0]
  // Os domínios de clientes continuam com o título padrão.
  if (!['nexawi.com.br', 'www.nexawi.com.br', 'localhost', '127.0.0.1'].includes(host)) return {}
  return {
    title: 'NexaWi | Comunicação visual, tecnologia, marketing e anúncios',
    description: 'Adesivos e banners, sistemas, sites, tráfego pago e anúncios no Wi-Fi. Escolha o que o seu negócio precisa e entre.',
    alternates: { canonical: 'https://www.nexawi.com.br/' },
  }
}

export default async function Page() {
  const requestHeaders = await headers()
  const host = requestHeaders.get('host') || ''
  let customDomainPage = null

  try {
    customDomainPage = await getLpByCustomDomain(host)
  } catch (error) {
    console.error('Erro ao resolver dominio personalizado de LP:', error)
  }

  if (customDomainPage) {
    return (
      <>
        <LpTrackingScripts config={customDomainPage.config} />
        <GeneratedLandingPage page={customDomainPage} config={customDomainPage.config} />
      </>
    )
  }

  return <PaginaPronta nome="inicio" html={html} />
}
