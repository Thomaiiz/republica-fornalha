"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Home } from "lucide-react"

const housePhotos = [
  { src: "/casa/casa-fachada.jpg", alt: "Fachada" },
  { src: "/casa/casa-sala.jpg", alt: "Sala de estar" },
  { src: "/casa/casa-cozinha.jpg", alt: "Cozinha" },
  { src: "/casa/casa-churrasqueira.jpg", alt: "Área de churrasqueira" },
  { src: "/casa/casa-lavanderia.jpg", alt: "Lavanderia" },
  { src: "/casa/casa-quarto.jpg", alt: "Quarto 1" },
  { src: "/casa/casa-quarto-2.jpg", alt: "Quarto 2" },
  { src: "/casa/casa-banheiro.jpg", alt: "Banheiro" },
  { src: "/casa/casa-estudos.jpg", alt: "Sala de estudos" },
]

export function Advantages() {
  const [currentPhoto, setCurrentPhoto] = useState(0)

  const nextPhoto = () => {
    setCurrentPhoto((prev) => (prev + 1) % housePhotos.length)
  }

  const prevPhoto = () => {
    setCurrentPhoto((prev) => (prev - 1 + housePhotos.length) % housePhotos.length)
  }

  return (
    <section id="casa" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Home className="w-10 h-10 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">CASA</h2>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Conheça nosso lar - um espaço pensado para proporcionar conforto e convivência
          </p>
          <div className="w-24 h-1 bg-primary mx-auto mt-4" />
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl">
            <Image
              src={housePhotos[currentPhoto].src || "/placeholder.svg"}
              alt=""
              aria-hidden
              fill
              className="object-cover scale-110 blur-2xl brightness-75"
            />
            <Image
              src={housePhotos[currentPhoto].src || "/placeholder.svg"}
              alt={housePhotos[currentPhoto].alt}
              fill
              className="object-contain transition-all duration-500"
            />
            <div className="absolute bottom-4 left-4 bg-foreground/80 text-background px-4 py-2 rounded-lg">
              <p className="font-medium">{housePhotos[currentPhoto].alt}</p>
            </div>
          </div>

          <button
            onClick={prevPhoto}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-white/40 transition-all duration-300 shadow-lg"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          <button
            onClick={nextPhoto}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-white/40 transition-all duration-300 shadow-lg"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          <div className="flex justify-center gap-2 mt-6">
            {housePhotos.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPhoto(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentPhoto ? "bg-primary" : "bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>

          {/* Thumbnails */}
          <div className="flex justify-center gap-2 mt-6 flex-wrap">
            {housePhotos.map((photo, index) => (
              <button
                key={index}
                onClick={() => setCurrentPhoto(index)}
                className={`relative w-20 h-14 rounded-lg overflow-hidden transition-all ${
                  index === currentPhoto ? "ring-2 ring-primary scale-105" : "opacity-60 hover:opacity-100"
                }`}
              >
                <Image src={photo.src || "/placeholder.svg"} alt={photo.alt} fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
