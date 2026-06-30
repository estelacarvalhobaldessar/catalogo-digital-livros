import { useState } from 'react'
import './App.css'

// Estados controlados pela interface.
const [busca, setBusca] = useState('')
const [categoriaAtiva, setCategoriaAtiva] = useState('Todas')
const [statusAtivo, setStatusAtivo] = useState('Todos')

const [favoritos, setFavoritos] = useState(() => {
 const favoritosSalvos = localStorage.getItem('biblioteca-viva:favoritos')
 return favoritosSalvos ? JSON.parse(favoritosSalvos) : []
})
