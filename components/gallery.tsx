import Image from "next/image"

const images = [
  { src: "/fornalha/missbixo-1.jpg", alt: "Miss Bixo" },
  { src: "/fornalha/fornalha-letras.jpg", alt: "Doutorada" },
  { src: "/fornalha/agua.jpg", alt: "Festa" },
  { src: "/fornalha/missbixo-2.jpg", alt: "Anjinhos" },
  { src: "/fornalha/bandeira.jpg", alt: "Fornalha" },
  { src: "/fornalha/galera-1.jpg", alt: "Moradores" },
  { src: "/fornalha/piscina.jpg", alt: "Festa na piscina" },
  { src: "/fornalha/trio-fornalha.jpg", alt: "Moradores com a camisa da Fornalha" },
]

export function Gallery() {
  return (
    <section id="galeria" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Momentos Inesquecíveis</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Algumas memórias de quem faz parte dessa história</p>
          <div className="w-24 h-1 bg-primary mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <div key={index} className="relative aspect-[4/3] overflow-hidden rounded-lg group cursor-pointer">
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors flex items-center justify-center">
                <span className="text-background font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                  {image.alt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
