import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './components/pages/Home'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Home/>
    {/* <App /> */}
  </StrictMode>,
)

// react hm do chejai return karta hai because ae strictmode consol ko khud eak bar debug kar deta hai
// {companyName: 'WsCubeTech', email: 'abc@gamil.com', phone: 8372989}
// {companyName: 'WsCubeTech', email: 'abc@gamil.com', phone: 8372989}