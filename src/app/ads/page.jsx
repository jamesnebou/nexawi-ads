import LandingPageRoot from '@/components/LandingPageRoot'

export const metadata = {
  title: 'NexaWi Ads | Em breve',
  description: 'Em breve, a sua marca na tela de quem usa o Wi-Fi da cidade. Peça para ser avisado quando abrir.',
  alternates: { canonical: 'https://www.nexawi.com.br/ads' },
}

export default function AdsPage() {
  return <LandingPageRoot emBreve />
}
