import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { ProductsProvider } from './context/ProductsProvider'
import { General } from './layouts/General'
import { Catalogo } from './components/Catalogo'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <ProductsProvider>
      <General>

      <Catalogo />
      </General>
    </ProductsProvider>
    </>
  )
}

export default App
