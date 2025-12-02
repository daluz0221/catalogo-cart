import type { Product } from "@/interfaces/Product.interface";
import { createContext, useEffect, useState, type PropsWithChildren } from "react";


interface ProductsProps {
    // state
    cartProduct: Product[];
    totalCartProducts: number;


    // Methods
    addProductToCart: (product: Product) => void;
    removingProductFromCart: (product: Product) => void;
}


export const ProductContext = createContext<ProductsProps>({} as ProductsProps);

const getProductsFromLocalStorage = ():Product[] => {
    const products = localStorage.getItem("productos");
    
    return products ? JSON.parse( products ) : [];
}


export const ProductsProvider = ( { children }:PropsWithChildren ) => {


    const [cartProducts, setCartProducts] = useState<Product[]>(getProductsFromLocalStorage());


    const addProductToCart = (product:Product) => {
      
        const productAlreadyInCart = cartProducts.find( p => p.title === product.title );

        if (productAlreadyInCart) return

        setCartProducts([...cartProducts, product])

    }

    const removingProductFromCart = (product: Product) => {
      const updateCartProducts = cartProducts.filter( p => p.id !== product.id)
      setCartProducts(updateCartProducts)
    }

    useEffect(() => {
        localStorage.setItem("productos", JSON.stringify( cartProducts ))

    }, [cartProducts])
    

    return (
        <ProductContext value={{
            cartProduct: cartProducts,
            totalCartProducts: cartProducts.length,

            //Methods
            addProductToCart: addProductToCart,
            removingProductFromCart: removingProductFromCart
        }}>
            {children}
        </ProductContext>
    )
  
}