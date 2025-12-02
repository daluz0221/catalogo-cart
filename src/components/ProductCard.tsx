import { Eye, ShoppingCart } from "lucide-react"
import { Button } from "./ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card"
import type { Product } from "@/interfaces/Product.interface"
import { use } from "react"
import { ProductContext } from "@/context/ProductsProvider"

interface Props {
    product: Product
}


export const ProductCard = ({ product }:Props) => {

    const { title, description, price, img = '' } = product

    const { addProductToCart, cartProduct, removingProductFromCart } = use(ProductContext);

    const handleAddingProduct = () => {
      addProductToCart(product)
    }

    const handleRemovigProduct = () => {
      removingProductFromCart(product)
    }

    const inCart = cartProduct.find( p => p === product)

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <img
          src={img || "/placeholder.svg"}
          alt={title}
          className="h-full w-full object-cover transition-transform hover:scale-105"
        />
        <div className="absolute top-2 right-2">
          <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">${price}</span>
        </div>
      </div>

      <CardHeader>
        <CardTitle className="line-clamp-1">{title}</CardTitle>
        <CardDescription className="line-clamp-2">{description}</CardDescription>
      </CardHeader>

      <CardFooter className="flex gap-2">
        <Button variant="outline" className="flex-1 gap-2 bg-transparent">
          <Eye className="h-4 w-4" />
          Ver más
        </Button>
        {
            inCart ? (
                <Button className="flex-1 gap-2" onClick={handleRemovigProduct}>
                    <ShoppingCart className="h-4 w-4" />
                    Quitar del carrito
                </Button>
            ) : (
                <Button className="flex-1 gap-2" onClick={handleAddingProduct}>
                    <ShoppingCart className="h-4 w-4" />
                    Agregar
                </Button>
            )
        }
      </CardFooter>
    </Card>
  )
}