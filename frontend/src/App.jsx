import ProductList from './components/ProductList'
import ProductForm from './components/ProductForm'

export default function App() {
  return (
    <div style={{background:'#000', minHeight:'100vh'}}>
      <div style={{
        background:'#111',
        padding:'1rem',
        color:'#fff',
        fontWeight:'bold',
        letterSpacing:'2px'
      }}>
        🏍️ MOTO STORE - PERFORMANCE
      </div>

      <ProductForm />
      <ProductList />
    </div>
  )
}