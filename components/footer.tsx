import Image from "next/image"
import Link from "next/link"
import { Instagram, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <Image src="/images/fornalha-20-281-29.png" alt="República Fornalha" width={60} height={75} />
            <div>
              <p className="font-bold text-lg">República Fornalha</p>
              <p className="text-sm text-background/70">Desde 2001</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
            >
              <Phone className="w-5 h-5" />
            </Link>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 text-center">
          <p className="text-sm text-background/70">© 2025 República Fornalha. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
