export default function TermsPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-50">
      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold mb-6">Termos de Uso</h1>

        <p className="text-neutral-300 mb-4">
          Bem-vindo(a)! Estes Termos de Uso regem o acesso e uso do conteúdo disponibilizado
          neste site. Ao utilizar este site e se inscrever para receber conteúdos por e-mail,
          você concorda com estes termos.
        </p>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">1. Conteúdo Educacional</h2>
          <p className="text-neutral-300">
            O conteúdo deste site é exclusivamente educacional. As estratégias apresentadas
            são baseadas em práticas comuns de marketing digital e crescimento orgânico no Instagram.
            Não garantimos resultados específicos.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">2. Resultados Variáveis</h2>
          <p className="text-neutral-300">
            Resultados dependem de diversos fatores, como:
          </p>
          <ul className="list-disc list-inside text-neutral-300 mt-2">
            <li>Nível de dedicação</li>
            <li>Nicho de atuação</li>
            <li>Qualidade e consistência do conteúdo</li>
            <li>Estratégias aplicadas</li>
          </ul>
          <p className="text-neutral-300 mt-2">
            Portanto, não há garantia de crescimento de seguidores, engajamento ou faturamento.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">3. Responsabilidade</h2>
          <p className="text-neutral-300">
            Você é responsável pela aplicação das estratégias em sua própria conta.
            Não nos responsabilizamos por qualquer consequência resultante do uso das informações
            fornecidas aqui.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">4. Inscrição por E-mail</h2>
          <p className="text-neutral-300">
            Ao se inscrever, você concorda em receber conteúdos, atualizações e materiais relacionados
            ao tema por e-mail. Você pode solicitar a exclusão dos seus dados a qualquer momento.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">5. Alterações nos Termos</h2>
          <p className="text-neutral-300">
            Estes termos podem ser atualizados periodicamente. Recomendamos que você revise esta página
            regularmente para se manter informado(a) sobre possíveis mudanças.
          </p>
        </section>

        <p className="text-neutral-400 mt-8">
          Última atualização: {new Date().toLocaleDateString("pt-BR")}
        </p>
      </div>
    </main>
  )
}
