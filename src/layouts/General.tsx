
import { Header } from "@/components/Header"
import type { PropsWithChildren } from "react"




export const General = ({children}:PropsWithChildren) => {


  return (
    <div className="min-h-screen">
       <Header/>
        { children }
    </div>
  )
}