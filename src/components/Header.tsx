import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ProductContext } from "@/context/ProductsProvider"
import { ShoppingCart } from "lucide-react"
import { use } from "react"


export const Header = () => {

    const { totalCartProducts } = use(ProductContext)
  return (
     <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-primary" />
                <span className="text-lg font-semibold">MiTienda</span>
                </div>

                <nav className="hidden md:flex items-center gap-6">
                <a href="#" className="text-sm font-medium transition-colors hover:text-primary">
                    Inicio
                </a>
                <a href="#" className="text-sm font-medium transition-colors hover:text-primary">
                    Productos
                </a>
                <a href="#" className="text-sm font-medium transition-colors hover:text-primary">
                    Categorías
                </a>
                <a href="#" className="text-sm font-medium transition-colors hover:text-primary">
                    Contacto
                </a>
                </nav>

                <Button variant="outline" size="icon" className="relative bg-transparent">
                <ShoppingCart className="h-5 w-5" />
                <Badge
                    variant="destructive"
                    className="absolute -right-2 -top-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                >
                    { totalCartProducts }
                </Badge>
                <span className="sr-only">Carrito de compras</span>
                </Button>
            </div>
        </header>
  )
}