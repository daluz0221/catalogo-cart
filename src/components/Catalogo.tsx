import { ProductContext } from "@/context/ProductsProvider"
import { products } from "@/data"
import { use } from "react"
import { ProductCard } from "./ProductCard"


const productos = products

export const Catalogo = () => {


  return (
    <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-balance">Nuestro Catálogo</h1>
          <p className="text-muted-foreground text-lg">Descubre nuestra selección de productos de alta calidad</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {productos.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </main>
  )
}