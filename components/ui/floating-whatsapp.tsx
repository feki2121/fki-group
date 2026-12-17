'use client'

import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { siteConfig } from '@/lib/site-config'

export function FloatingWhatsApp() {
  const [isContactVisible, setIsContactVisible] = useState(false)
  const phoneNumber = siteConfig.whatsappPhone.replace(/\D/g, '')
  const isConfigured = /^\d{8,15}$/.test(phoneNumber)

  useEffect(() => {
    const contactSection = document.getElementById('contact')
    if (!contactSection) return

    const observer = new IntersectionObserver(([entry]) => {
      setIsContactVisible(entry.isIntersecting)
    }, { threshold: 0.01 })

    observer.observe(contactSection)
    return () => observer.disconnect()
  }, [])

  if (isContactVisible) return null

  return (
    <a
      className="floating-whatsapp"
      href={isConfigured ? `https://wa.me/${phoneNumber}` : '/#contact'}
      aria-label={isConfigured ? 'Contacter FKI GROUP sur WhatsApp' : 'WhatsApp à configurer — accéder au formulaire de contact'}
      title={isConfigured ? 'WhatsApp' : 'Configurez le numéro dans lib/site-config.ts'}
      target={isConfigured ? '_blank' : undefined}
      rel={isConfigured ? 'noreferrer' : undefined}
    >
      <MessageCircle aria-hidden="true" size={20} />
      <span>WhatsApp</span>
    </a>
  )
}
