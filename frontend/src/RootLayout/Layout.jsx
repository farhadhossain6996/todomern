import React from 'react'

import { Outlet } from 'react-router'
import Navbar from '../components/section/Navbar'
import Footer from '../components/section/Footer'

const Layout = () => {
  return (
    <>
    <Navbar/>
   <main>
    <Outlet/>
   </main>
    <Footer/>

    
    </>
  )
}

export default Layout