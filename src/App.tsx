import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { ProductsProvider } from './context/ProductsProvider'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <ProductsProvider>

      <h1>Hola mundo</h1>
    </ProductsProvider>
    </>
  )
}

export default App
