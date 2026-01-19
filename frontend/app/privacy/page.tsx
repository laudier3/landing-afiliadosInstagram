export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-50">
      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold mb-6">Política de Privacidade</h1>

        <p className="text-neutral-300 mb-4">
          A sua privacidade é importante para nós. Esta política descreve como coletamos,
          usamos, armazenamos e protegemos os seus dados pessoais ao utilizar este site.
        </p>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">1. Dados coletados</h2>
          <p className="text-neutral-300">
            Coletamos apenas os dados necessários para fornecer o serviço, como o seu e-mail,
            quando você se inscreve para receber conteúdos e atualizações.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">2. Finalidade do uso</h2>
          <p className="text-neutral-300">
            O e-mail é utilizado exclusivamente para:
          </p>
          <ul className="list-disc list-inside text-neutral-300 mt-2">
            <li>Enviar conteúdos e atualizações relevantes</li>
            <li>Informar sobre novos treinamentos e materiais</li>
            <li>Melhorar a experiência do usuário</li>
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">3. Compartilhamento de dados</h2>
          <p className="text-neutral-300">
            Não vendemos, alugamos ou compartilhamos seus dados pessoais com terceiros,
            exceto quando exigido por lei ou para cumprir obrigações legais.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">4. Segurança</h2>
          <p className="text-neutral-300">
            Adotamos medidas de segurança para proteger seus dados contra acesso não autorizado,
            perda ou alteração. Apesar disso, nenhum sistema é 100% infalível.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">5. Cookies e ferramentas de análise</h2>
          <p className="text-neutral-300">
            Podemos utilizar ferramentas de análise e cookies para melhorar o desempenho do site
            e entender o comportamento dos usuários. Essas ferramentas não armazenam dados pessoais
            sensíveis.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">6. Exclusão de dados</h2>
          <p className="text-neutral-300">
            Você pode solicitar a exclusão de seus dados a qualquer momento.
            Para isso, envie uma mensagem através da página de contato ou pelo e-mail de suporte.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">7. Alterações nesta política</h2>
          <p className="text-neutral-300">
            Esta política pode ser atualizada periodicamente. Recomendamos que você revise
            esta página regularmente para se manter informado sobre quaisquer alterações.
          </p>
        </section>

        <p className="text-neutral-400 mt-8">
          Última atualização: {new Date().toLocaleDateString("pt-BR")}
        </p>
      </div>
    </main>
  )
}
