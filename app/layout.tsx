import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Atualização em Transtornos Mentais e Psicofarmacologia | Instituto PsiFarma',
  description: 'Domine Psicofarmacologia com Segurança, Clareza e Autonomia Clínica. Curso especializado para Psicólogos com perspectiva integrada em Neurociência.',
  keywords: 'psicofarmacologia, transtornos mentais, neurociência, curso psicologia, DSM-5, Instituto PsiFarma',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}

