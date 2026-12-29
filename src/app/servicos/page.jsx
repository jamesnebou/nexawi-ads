import PaginaPronta from '@/components/PaginaPronta'
import html from '@/paginas/marketing'

export const metadata = {
  title: 'NexaWi Marketing | Artes, vídeos, anúncios e sites',
  description: 'Kits de artes, vídeos animados, gestão de anúncios, páginas de venda e sites. Veja os valores e comece por uma peça só.',
  alternates: { canonical: 'https://www.nexawi.com.br/servicos' },
}

export default function ServicosPage() {
  return <PaginaPronta nome="marketing" html={html} />
}
