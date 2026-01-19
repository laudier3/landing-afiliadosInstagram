'use client'

import { useState } from 'react'
import { Button } from '../../components/ui/button'
import emailjs from 'emailjs-com'

export default function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const SERVICE_ID = process.env.NEXT_PUBLIC_SERVICE_ID
  const TEMPLATE_ID = process.env.NEXT_PUBLIC_TEMPLATE_ID
  const PUBLIC_KEY = process.env.NEXT_PUBLIC_PUBLIC_KEY

  function validateEmail(email: string) {
    return /\S+@\S+\.\S+/.test(email)
  }

  async function handleSend() {
    if (name.trim().length < 3) {
      setStatus('Digite seu nome completo.')
      return
    }

    if (!validateEmail(email)) {
      setStatus('Digite um e-mail válido.')
      return
    }

    if (subject.trim().length < 5) {
      setStatus('Digite um assunto com pelo menos 5 caracteres.')
      return
    }

    if (message.trim().length < 10) {
      setStatus('Escreva uma mensagem com pelo menos 10 caracteres.')
      return
    }

    setLoading(true)
    setStatus(null)

    try {
      await emailjs.send(
        SERVICE_ID!,
        TEMPLATE_ID!,
        {
          nome: name,
          'e-mail': email,
          tempo: new Date().toLocaleString(),
          assunto: subject,      // ✅ ADICIONADO
          mensagem: message,
        },
        PUBLIC_KEY!
      )

      setStatus('Mensagem enviada com sucesso!')
      setName('')
      setEmail('')
      setSubject('')
      setMessage('')
    } catch (error) {
      setStatus('Erro ao enviar mensagem. Tente novamente mais tarde.')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-50">
      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold mb-6">Contato</h1>
        <p className="text-neutral-300 mb-6">
          Para dúvidas, suporte ou solicitações, envie uma mensagem abaixo:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nome completo"
            className="w-full p-4 rounded-xl bg-neutral-900 border border-neutral-800 text-white"
          />

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Seu e-mail"
            className="w-full p-4 rounded-xl bg-neutral-900 border border-neutral-800 text-white"
          />
        </div>

        <input
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Assunto"
          className="w-full p-4 rounded-xl bg-neutral-900 border border-neutral-800 text-white mt-4"
        />

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Escreva sua mensagem..."
          className="w-full p-4 rounded-xl bg-neutral-900 border border-neutral-800 text-white min-h-[150px] mt-4"
        />

        <Button
          size="lg"
          className="mt-4 bg-purple-600 hover:bg-purple-700"
          onClick={handleSend}
          disabled={loading}
        >
          {loading ? 'Enviando...' : 'Enviar mensagem'}
        </Button>

        {status && (
          <p className="mt-4 text-neutral-300">{status}</p>
        )}
      </div>
    </main>
  )
}
