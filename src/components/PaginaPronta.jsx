// Página pronta em HTML, com estilo próprio carregado só nela.
export default function PaginaPronta({ nome, html }) {
  return (
    <>
      <link rel="stylesheet" href={`/paginas/${nome}/pagina.css`} />
      <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html }} />
    </>
  )
}
