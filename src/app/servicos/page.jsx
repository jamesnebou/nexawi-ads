import PaginaPronta from '@/components/PaginaPronta'
import html from '@/paginas/marketing'

export const metadata = {
  title: 'NexaWi Marketing | Sites, anúncios, design e plaquinhas',
  description: 'O post, o anúncio e o site que levam o cliente até o seu WhatsApp. Veja os valores e comece por uma peça só.',
  alternates: { canonical: 'https://www.nexawi.com.br/servicos' },
}

export default function ServicosPage() {
  return <PaginaPronta nome="marketing" html={html} />
}
