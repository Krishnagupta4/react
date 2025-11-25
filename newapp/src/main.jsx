import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import { Home } from './components/pages/home'
import About from './components/pages/About'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <Home/>
  {/* <About/> */}
  </StrictMode>,
)
