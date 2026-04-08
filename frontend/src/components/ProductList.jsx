import { useEffect, useState } from 'react'
import api from '../services/api'

export default function ProductList() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    api.get('/products/').then(res => setProducts(res.data))
  }, [])

  return (
    <div style={{padding:'2rem'}}>
      <h1 style={{color:'#ff0000'}}>🔥 Catálogo de Motos</h1>

      <div style={{
        display:'grid',
        gridTemplateColumns:'repeat(auto-fill, minmax(250px,1fr))',
        gap:'20px'
      }}>

        {products.map(p => (
          <div key={p.id} style={{
            background:'#111',
            border:'1px solid #222',
            borderRadius:'10px',
            overflow:'hidden',
            transition:'0.3s'
          }}>

            <img
              src={p.image_url}
              alt={p.name}
              style={{width:'100%', height:'200px', objectFit:'cover'}}
            />

            <div style={{padding:'1rem', color:'#fff'}}>
              <h3>{p.name}</h3>
              <p>${p.price}</p>
              <p style={{fontSize:'12px', color:'#aaa'}}>Stock: {p.stock}</p>
            </div>
          </div>
        ))}

      </div>
    </div>
  )
}
