// import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import './style.css'

import { ContextProvider } from './context/ContextApp.jsx'




ReactDOM.createRoot(document.getElementById('root')).render(
  
< ContextProvider>
     <App />
</ ContextProvider >  

 
)
