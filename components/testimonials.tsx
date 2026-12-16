"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, PartyPopper, Flame, Flag, Heart, Shirt } from "lucide-react"
import { Button } from "@/components/ui/button"

const parties = [
  {
    name: "Chamae que o Pai tá Loko",
    description:
      "A festa mais insana da Fornalha. Uma noite de muita energia e diversão que todo universitário precisa viver.",
    image: "/fornalha/equipe-chamae.jpg",
    icon: Flame,
  },
  {
    name: "Independência das Repúblicas",
    description: "Celebração da liberdade universitária. Todas as repúblicas se reúnem para uma festa épica.",
    image: "/fornalha/independencia.jpg",
    icon: Flag,
  },
  {
    name: "Tchau Pra Quem Namora",
    description: "A festa dos solteiros! Se você está livre, essa é a sua noite. Diversão garantida.",
    image: "/fornalha/tchau-pra-quem-namora.jpg",
    icon: Heart,
  },
  {
    name: "Fogo na Roupa",
    description: "A festa temática da Fornalha! Vista sua melhor roupa e venha queimar a pista de dança com a gente.",
    image: "/fornalha/palco-chamae.jpg",
    icon: Shirt,
  },
]

export function Testimonials() {
  const [startIndex, setStartIndex] = useState(0)

  const nextSlide = () => {
    setStartIndex((prev) => (prev + 1) % parties.length)
  }

  const prevSlide = () => {
    setStartIndex((prev) => (prev - 1 + parties.length) % parties.length)
  }

  const getVisibleParties = () => {
    const visible = []
    for (let i = 0; i < 3; i++) {
      visible.push(parties[(startIndex + i) % parties.length])
    }
    return visible
  }

  return (
    <section id="festas" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <PartyPopper className="w-10 h-10 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Organizações de Festas</h2>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">Tradição em eventos que marcam a vida universitária</p>
          <div className="w-24 h-1 bg-primary mx-auto mt-4" />
        </div>

        <div className="relative max-w-6xl mx-auto">
          <div className="flex items-center gap-4">
            {/* Seta esquerda */}
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="hidden md:flex shrink-0 bg-background hover:bg-muted border-border text-foreground rounded-full w-12 h-12"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>

            {/* Cards */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
              {getVisibleParties().map((party, index) => {
                const IconComponent = party.icon
                return (
                  <div key={index} className="group">
                    {/* Card com imagem */}
                    <div className="relative rounded-2xl overflow-hidden mb-4 shadow-lg">
                      <div className="aspect-[4/3] relative">
                        <Image
                          src={party.image || "/placeholder.svg"}
                          alt={party.name}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      {/* Badge com ícone */}
                      <div className="absolute top-4 left-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg">
                        <IconComponent className="w-6 h-6 text-primary-foreground" />
                      </div>
                    </div>

                    {/* Texto abaixo */}
                    <div className="px-2">
                      <h3 className="text-xl font-bold text-foreground mb-2">{party.name}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{party.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Seta direita */}
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="hidden md:flex shrink-0 bg-background hover:bg-muted border-border text-foreground rounded-full w-12 h-12"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>

          {/* Setas mobile */}
          <div className="flex justify-center gap-4 mt-6 md:hidden">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="bg-background hover:bg-muted border-border text-foreground rounded-full w-12 h-12"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="bg-background hover:bg-muted border-border text-foreground rounded-full w-12 h-12"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
