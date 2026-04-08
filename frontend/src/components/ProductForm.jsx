import { useState } from 'react'
import api from '../services/api'

export default function ProductForm() {
  const [form, setForm] = useState({
    name:'',
    description:'',
    price:'',
    stock:'',
    image_url:''
  })

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value})
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const data = {
      ...form,
      price: parseFloat(form.price),
      stock: parseInt(form.stock)
    }

    await api.post('/products/', data)
    alert('Producto creado 🔥')
    window.location.reload()
  }

  return (
    <form onSubmit={handleSubmit} style={{padding:'2rem'}}>
      <h2 style={{color:'#ff0000'}}>➕ Agregar Moto</h2>

      <input name="name" placeholder="Nombre" onChange={handleChange} />
      <input name="description" placeholder="Descripción" onChange={handleChange} />
      <input name="price" placeholder="Precio" onChange={handleChange} />
      <input name="stock" placeholder="Stock" onChange={handleChange} />
      <input name="image_url" placeholder="URL Imagen (S3)" onChange={handleChange} />

      <button style={{
        background:'#ff0000',
        color:'#fff',
        padding:'10px',
        border:'none',
        marginTop:'10px'
      }}>
        Crear
      </button>
    </form>
  )
}