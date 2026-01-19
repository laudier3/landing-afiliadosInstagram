'use client'

import { useState, useEffect } from 'react'
import { Button } from '../components/ui/button'
import { Card, CardContent } from '../components/ui/card'

export default function LandingPage() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [list, setList] = useState<string[]>([])

  // Carrega a lista do LocalStorage quando a página abre
  useEffect(() => {
    const saved = localStorage.getItem('emailList')
    if (saved) setList(JSON.parse(saved))
  }, [])

  function validateEmail(email: string) {
    return /\S+@\S+\.\S+/.test(email)
  }

  async function handleSubscribe() {
    if (!email.trim() || !validateEmail(email)) {
      setMessage('Por favor, insira um e-mail válido.')
      return
    }

    setLoading(true)
    setMessage(null)

    const subject = "Quero crecer minha conta no seguidores no instagram"
    const url_api= process.env.NEXT_PUBLIC_URL_API

    try {
      const res = await fetch( `${url_api}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, subject })
      })

      const data = await res.json()

      // Se deu erro no backend
      if (!res.ok) {
        setMessage(data.error || 'Erro ao cadastrar. Tente novamente.')
        setLoading(false)
        return
      }

      // Se já existe no localstorage
      if (list.includes(email)) {
        setMessage('Esse e-mail já está cadastrado.')
        setLoading(false)
        return
      }

      const newList = [...list, email]
      setList(newList)
      localStorage.setItem('emailList', JSON.stringify(newList))

      // Usa a mensagem do backend (message)
      setMessage(data.message || 'Obrigado! Em breve você receberá o conteúdo no seu e-mail.')
      setEmail('')
      setLoading(false)

    } catch (err) {
      setMessage('Erro de conexão. Tente novamente mais tarde.')
      setLoading(false)
    }
  }

  return (
    <main className="relative min-h-screen bg-neutral-950 text-neutral-50 overflow-hidden">

      {/* HERO */}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-transparent to-indigo-500/20" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">

          {/* TEXTO */}
          <div>
            <span className="inline-block mb-4 rounded-full bg-purple-500/10 px-4 py-1 text-xs sm:text-sm text-purple-400">
              Crescimento real no Instagram
            </span>

            <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight">
              Aprenda a crescer no Instagram{' '}
              <span className="text-purple-400">
                com estratégia, consistência e método
              </span>
            </h1>

            <p className="mt-4 sm:mt-6 text-base sm:text-lg text-neutral-300">
              Treinamento educacional para aumentar seguidores de forma orgânica, com conteúdo
              de valor e técnicas sustentáveis — sem promessas mágicas.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="w-full sm:w-auto text-base sm:text-lg px-6 py-5 bg-purple-600 hover:bg-purple-700 transition"
                onClick={() => window.location.href = '#cta'}
              >
                Quero aprender
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto text-base sm:text-lg px-7 py-5 border-2 border-purple-500 text-purple-200 hover:bg-purple-500/10"
                onClick={() => window.location.href = '#faq'}
              >
                Ver como funciona
              </Button>
            </div>
          </div>

          {/* VÍDEO LOCAL */}
          <div className="flex flex-col gap-6">
            <video
              src="/videos/instagram-estrategia.mp4"
              controls
              playsInline
              className="rounded-xl shadow-lg w-full h-72 sm:h-96 md:h-[420px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12">
            O que você vai aprender
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: '📈',
                title: 'Crescimento consistente',
                desc: 'Estratégias aplicáveis para crescer com constância e previsibilidade.'
              },
              {
                icon: '🧠',
                title: 'Algoritmo do Instagram',
                desc: 'Como o Instagram distribui conteúdo e como se adaptar a isso.'
              },
              {
                icon: '🎯',
                title: 'Conteúdo estratégico',
                desc: 'Criação de posts e vídeos que geram alcance e engajamento reais.'
              },
            ].map((item) => (
              <Card key={item.title} className="bg-neutral-900 border-neutral-800">
                <CardContent className="p-6">
                  <span className="text-3xl">{item.icon}</span>
                  <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-neutral-400">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* MÉTODO */}
      <section className="py-16 md:py-24 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
            Um método baseado em prática real
          </h2>

          <p className="mt-6 text-neutral-300 max-w-3xl mx-auto">
            O crescimento no Instagram depende de análise, testes e consistência.
            Aqui você aprende a aplicar estratégias que funcionam no longo prazo,
            sem depender de truques ou automações arriscadas.
          </p>

          <p className="mt-4 text-neutral-400 max-w-3xl mx-auto">
            <strong>Importante:</strong> resultados variam conforme dedicação, tempo,
            nicho e aplicação das estratégias. Não garantimos números específicos.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-12 text-center text-white">
            Perguntas frequentes
          </h2>

          <div className="space-y-6 text-neutral-300">
            <div>
              <h3 className="font-semibold text-white">
                Em quanto tempo os resultados aparecem?
              </h3>
              <p>
                O tempo varia conforme a aplicação prática e a constância de cada pessoa.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                Funciona para perfis pequenos?
              </h3>
              <p>
                Sim. O método foi pensado desde o zero até perfis em crescimento.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                Preciso aparecer nos vídeos?
              </h3>
              <p>
                Não. Existem estratégias com e sem exposição pessoal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section id="cta" className="py-16 md:py-24 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
          Comece a crescer com estratégia
        </h2>

        <p className="mt-4 text-neutral-300">
          Aprenda a construir audiência de forma consciente e sustentável.
        </p>

        <div className="mt-8 max-w-xl mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Digite seu melhor e-mail"
            className="w-full p-4 rounded-xl bg-neutral-900 border border-neutral-800 text-white"
          />

          <Button
            size="lg"
            className="mt-4 w-full px-10 py-6 text-lg bg-purple-600 hover:bg-purple-700 transition"
            onClick={handleSubscribe}
            disabled={loading}
          >
            {loading ? 'Enviando...' : 'Quero começar agora'}
          </Button>

          {message && (
            <p className="mt-4 text-sm text-neutral-300">
              {message}
            </p>
          )}

          {/* EXIBE QUANTOS E-MAILS JÁ FORAM CADASTRADOS */}
          <p className="mt-6 text-sm text-neutral-500">
            {list.length} e-mails cadastrados.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 border-t border-neutral-800 text-center text-xs sm:text-sm text-neutral-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            © 2025 Educação Digital • Crescimento real no Instagram
          </div>

          <div className="flex gap-4 flex-wrap justify-center">
            <a href="/privacy" className="hover:text-white transition">Política de Privacidade</a>
            <a href="/terms" className="hover:text-white transition">Termos de Uso</a>
            <a href="/contact" className="hover:text-white transition">Contato</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
