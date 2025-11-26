import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './component/pages/Home'
import Services from './component/pages/Services'
import Aboutus from './component/pages/About'
import Cart from './component/pages/Cart'
import Login from './component/pages/Login'
import Faq from './component/pages/Faq'
import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './component/common/Layout'




createRoot(document.getElementById('root')).render(
  <StrictMode>
  <BrowserRouter>
  <Routes>
    <Route element={<Layout/>}>
    {/* slash means=http://localhost:5173/
    element-kiya call hoga batata hai
    */}
    {/* http://localhost:5173/ */}
    <Route path={'/'} element={<Home/>} />
  {/* http://localhost:5173/about-us
    esmai url hm khuch vi dai saktai hai <Route path={'/about-us.krishna'} element={<Aboutus/>}*/}
    <Route path={'/about-us'} element={<Aboutus/>} />
    <Route path={'/services'} element={<Services/>} />
    <Route path={'/cart'} element={<Cart/>} />
    
    <Route path={'/faq'} element={<Faq/>} />
    </Route>
    <Route path={'/login'} element={<Login/>} />
  </Routes>
  </BrowserRouter>

  </StrictMode>,
)
