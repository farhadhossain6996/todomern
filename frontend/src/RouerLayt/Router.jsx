import React from 'react'
import { Route, Routes } from 'react-router'
import Home from '../pages/Home'
import Error from '../pages/Error'
import Layout from '../RootLayout/Layout'

const Router = () => {
  return (
   <>
   <Routes>
<Route path="/" element={<Layout />}>
   
<Route index element={<Home/>} />
<Route path="*" element={<Error />} />

    
</Route>

   </Routes>


   </>
  )
}

export default Router