import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
// Este arquivo e o ponto de entrada da aplicacao.
// Ele conecta o componente principal App a div root que existe no index.html.
ReactDOM.createRoot(document.getElementById('root')).render(
<React.StrictMode>
<App />
</React.StrictMode>,
)
