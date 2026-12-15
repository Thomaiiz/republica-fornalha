"use client"

import { Button } from "@/components/ui/button"
import { Flame } from "lucide-react"

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/fornalha/hero.jpg')`,
        }}
      />
      <div className="absolute inset-0 bg-foreground/40" />

      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="flex justify-center mb-6">
          <div className="bg-primary px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
            <Flame className="w-5 h-5 text-primary-foreground" />
            <span className="text-primary-foreground text-sm font-bold">25 ANOS DE HISTÓRIA</span>
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-background mb-6 text-balance">
          Viva os Melhores Anos
          <br />
          da <span className="text-primary">Sua Vida</span>.
        </h1>

        <p className="text-lg md:text-xl text-background/90 max-w-2xl mx-auto mb-8">
          Onde o fogo da amizade nunca apaga. Na República Fornalha, você encontra muito mais que um lar - encontra uma
          família para toda a vida.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8">
            <a href="#contato">Quero ser Morador 2026</a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-background text-background hover:bg-background hover:text-foreground text-lg px-8 bg-transparent"
            asChild
          >
            <a href="#sobre">Conhecer a Rep</a>
          </Button>
        </div>

      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 border-2 border-background/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-background/50 rounded-full" />
        </div>
      </div>
    </section>
  )
}
