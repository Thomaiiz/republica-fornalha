"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Instagram, Phone, MapPin } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    course: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [waLink, setWaLink] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const whatsappNumber = "5519999060074"
    const message = `Olá! Meu nome é ${formData.name}.%0A%0ATelefone: ${formData.phone}%0A%0ACurso: ${formData.course}`

    const link = `https://wa.me/${whatsappNumber}?text=${message}`
    const win = window.open(link, "_blank")
    setWaLink(win ? "" : link)

    setFormData({ name: "", phone: "", course: "" })
    setIsSubmitting(false)
  }

  return (
    <section id="contato" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Venha morar com a gente!</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Entre em contato e saiba mais sobre as vagas disponíveis
          </p>
          <div className="w-24 h-1 bg-primary mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Lado esquerdo - Informações e Formulário */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-6">Informações de Contato</h3>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Instagram className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Instagram</p>
                    <a
                      href="https://instagram.com/republicafornalha"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      @republicafornalha
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">WhatsApp</p>
                    <a
                      href="https://wa.me/5519999060074"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      (19) 99906-0074
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Localização</p>
                    <p className="text-muted-foreground">R. Expedicionários do Brasil, 1057 - Jardim Artico</p>
                    <p className="text-muted-foreground">Araraquara - SP, 14801-360</p>
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                placeholder="Seu nome"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="bg-muted border-border"
              />
              <Input
                placeholder="Seu telefone/WhatsApp"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                className="bg-muted border-border"
              />
              <Input
                placeholder="Seu curso"
                value={formData.course}
                onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                required
                className="bg-muted border-border"
              />
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isSubmitting ? "Enviando..." : "Enviar via WhatsApp"}
              </Button>
              {waLink && (
                <p className="text-sm text-muted-foreground">
                  Se o WhatsApp não abriu,{" "}
                  <a href={waLink} target="_blank" rel="noopener noreferrer" className="text-primary font-medium underline">
                    clique aqui para enviar
                  </a>
                  .
                </p>
              )}
            </form>
          </div>

          <div className="h-full min-h-[400px] rounded-xl overflow-hidden shadow-lg">
            <iframe
              src="https://maps.google.com/maps?q=R.%20Expedicion%C3%A1rios%20do%20Brasil%2C%201057%20-%20Jardim%20Artico%2C%20Araraquara%20-%20SP%2C%2014801-360&z=16&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização República Fornalha"
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
