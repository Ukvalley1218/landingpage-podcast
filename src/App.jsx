import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Podcast from './pages/Podcast'
// import CheckoutPage from './pages/Checkout'
import SuccessPage from './pages/SuccessPage'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsAndConditions from './pages/TermsAndConditions'
import ReturnPolicy from './pages/ReturnPolicy'
import ShippingPolicy from './pages/ShippingPolicy'
import PayementPolicy from './pages/PaymentPolicy'
import CookiePolicy from './pages/CookiePolicy'

function App() {
  

  return (
    <>
     
     <Routes>
      <Route path='/podcast' element={<Podcast/>}/>
      {/* <Route path='/podcast/checkout' element={<CheckoutPage/>}/> */}
    <Route path='/podcast/success' element={<SuccessPage/>}/>
    <Route path='/podcast/privacy-policy' element={<PrivacyPolicy/>}/>
    <Route path='/podcast/terms' element={<TermsAndConditions/>}/>
    <Route path='/podcast/return-policy' element={<ReturnPolicy/>}/>
    <Route path='/podcast/shipping-policy' element={<ShippingPolicy/>}/>
    <Route path='/podcast/payment-policy' element={<PayementPolicy/>}/>
    <Route path='/podcast/cookie-policy' element={<CookiePolicy/>}/>
     </Routes>
    </>
  )
}

export default App
