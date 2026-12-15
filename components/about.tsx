"use client"

import { useState } from "react"
import Image from "next/image"
import { Flame, Users, GraduationCap, Heart, ChevronLeft, ChevronRight, Home } from "lucide-react"

const photos = [
  { src: "/fornalha/pintados.jpg", alt: "Galera da Fornalha pintada" },
  { src: "/fornalha/bandeira.jpg", alt: "Bandeira da Fornalha" },
  { src: "/fornalha/missbixo-3.jpg", alt: "Miss Bixo" },
  { src: "/fornalha/equipe-chamae.jpg", alt: "Equipe no palco" },
  { src: "/fornalha/meninas-bandeira.jpg", alt: "Meninas da Fornalha" },
  { src: "/fornalha/galera-25-anos.jpg", alt: "Galera dos 25 anos" },
  { src: "/fornalha/fornalha-2001.jpg", alt: "FORNALHA 2001" },
  { src: "/fornalha/herois.jpg", alt: "Fornalha de heróis" },
  { src: "/fornalha/galera-bandeira.jpg", alt: "Galera reunida com a bandeira" },
  { src: "/fornalha/bandeira-campo.jpg", alt: "Galera com a bandeira no campo" },
]

export function About() {
  const [currentPhoto, setCurrentPhoto] = useState(0)

  const nextPhoto = () => {
    setCurrentPhoto((prev) => (prev + 1) % photos.length)
  }

  const prevPhoto = () => {
    setCurrentPhoto((prev) => (prev - 1 + photos.length) % photos.length)
  }

  return (
    <section id="sobre" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            BEM VINDO AO MELHOR CAPÍTULO DA SUA VIDA!
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto" />
        </div>

        <div className="relative max-w-2xl mx-auto mb-16">
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-2xl">
            <Image
              src={photos[currentPhoto].src || "/placeholder.svg"}
              alt={photos[currentPhoto].alt}
              fill
              className="object-cover transition-all duration-500"
            />
          </div>

          <button
            onClick={prevPhoto}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-gradient-to-br from-primary/80 to-primary/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:from-primary hover:to-primary/80 hover:scale-110 transition-all duration-300 shadow-xl"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          <button
            onClick={nextPhoto}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-gradient-to-br from-primary/80 to-primary/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:from-primary hover:to-primary/80 hover:scale-110 transition-all duration-300 shadow-xl"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          <div className="flex justify-center gap-2 mt-4">
            {photos.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPhoto(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentPhoto ? "bg-primary" : "bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <Image
              src="/images/fornalha-20-281-29.png"
              alt="República Fornalha - Desde 2001"
              width={360}
              height={360}
              className="w-full max-w-xs h-auto drop-shadow-xl"
            />
          </div>

          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Home className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">CONHEÇA A FORNALHA!</h3>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Desde 2001, a República Fornalha é muito mais do que um lugar para morar: é um espaço acolhedor onde a
              amizade, a convivência e o crescimento pessoal se unem. Nossa república oferece a verdadeira experiência
              universitária, combinando tradição, diversão, união e, principalmente, o respeito.
            </p>

            <p className="text-muted-foreground mb-8 leading-relaxed">
              A República Fornalha é construída sobre pilares de amizade, respeito e cooperação. Nosso foco é criar um
              ambiente que estimule tanto o desempenho acadêmico quanto as vivências inesquecíveis que definem a vida
              universitária. Aqui, os moradores encontram apoio mútuo, com ensinamentos valiosos que contribuirão para a
              vida adulta, e criam laços que levam para a vida toda.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Flame className="w-6 h-6 text-primary" />
                </div>
                <span className="font-medium text-foreground">Tradição</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <span className="font-medium text-foreground">União</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-primary" />
                </div>
                <span className="font-medium text-foreground">Crescimento</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <span className="font-medium text-foreground">Respeito</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
