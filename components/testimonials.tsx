"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, PartyPopper, Flame, Flag, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

const parties = [
  {
    name: "Chamae que o Pai tá Loko",
    description:
      "A maior festa de Araraquara, organizada pela Fornalha junto com a Rep Pardieiro. Palco gigante, atrações de peso e a cidade inteira reunida num dia que ninguém esquece.",
    image: "/fornalha/equipe-chamae.jpg",
    icon: Flame,
  },
  {
    name: "Independência das Repúblicas",
    description: "A festa da espuma das repúblicas de Araraquara, já na 17ª edição. Uma tarde inteira de espuma, música e as reps reunidas no mesmo lugar.",
    image: "/fornalha/independencia.jpg",
    icon: Flag,
  },
  {
    name: "Tchau Pra Quem Namora",
    description: "A festa mais romântica do ano, no Dia dos Namorados. Open bar a noite toda pra quem prefere comemorar com a galera, já na 3ª edição.",
    image: "/fornalha/tchau-pra-quem-namora.jpg",
    icon: Heart,
  },
]

export function Testimonials() {
  const [startIndex, setStartIndex] = useState(0)
  const hasMore = parties.length > 3

  const nextSlide = () => {
    setStartIndex((prev) => (prev + 1) % parties.length)
  }

  const prevSlide = () => {
    setStartIndex((prev) => (prev - 1 + parties.length) % parties.length)
  }

  const getVisibleParties = () => {
    const visible = []
    for (let i = 0; i < Math.min(3, parties.length); i++) {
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
            {hasMore && (
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="hidden md:flex shrink-0 bg-background hover:bg-muted border-border text-foreground rounded-full w-12 h-12"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>
            )}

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
            {hasMore && (
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="hidden md:flex shrink-0 bg-background hover:bg-muted border-border text-foreground rounded-full w-12 h-12"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
            )}
          </div>

          {/* Setas mobile */}
          <div className={`flex justify-center gap-4 mt-6 md:hidden ${hasMore ? "" : "!hidden"}`}>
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
