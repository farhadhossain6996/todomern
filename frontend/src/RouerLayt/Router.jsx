import React from 'react'
import { Route, Routes } from 'react-router'
import Home from '../pages/Home'
import Error from '../pages/Error'
import Layout from '../RootLayout/Layout'
import SignUp from '../components/HelperSection/SignUp'
import SignIn from '../components/HelperSection/SignIn'
import Todo from '../pages/todo'
import About from '../pages/About'
import Myaccount from '../components/section/Myaccount'



const Router = () => {
  return (
   <>
   <Routes>
<Route path="/" element={<Layout />}>
   
<Route index element={<Home/>} />

<Route path="about" element={<About/>} />
<Route path="todo" element={<Todo/>} />
<Route path="account" element={<Myaccount/>} />
<Route path="signUp" element={<SignUp/>} />
<Route path="signIn" element={<SignIn/>} />
<Route path="*" element={<Error />} />

    
</Route>

   </Routes>


   </>
  )
}

export default Router