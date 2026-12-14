import { HamburgerIcon, Menu, MenuIcon, Receipt, User, X, } from "lucide-react";
import { useState,useRef } from 'react';
import SingnUp from "../HelperSection/SignUp";
import SignUp from "../HelperSection/SignUp";
import SignIn from "../HelperSection/SignIn";
import { Link } from "react-router";



const Navbar = () => {
    const [signUp,setSignUp]=useState(false)
    const[signIn,setSignIn]=useState(false)
    const containerRef = useRef(null);
    const [mobileMenu,setMobileMenu]=useState(false)
  return (
   <section >
<div className="container   ">
<div className=" hidden md:flex justify-between items-center  ">
      {/* logoPart */}
<div className="flex gap-x-2 ">
<Receipt className='text-orange-400'/>
<h4 className='text-black '> <span className='font-bold'>Todo</span>List</h4>
</div>
<div className=" ">
<ul className='flex items-center justify-between gap-x-6'>
 <Link to ="/">Home </Link>
 <li>About Us </li>
 <Link to = "todo"> Todo </Link>
 
</ul>

</div>
<div  className=" flex justify-between items-center gap-x-6 ">
<div  key={containerRef} className="">
<button  onClick={()=>setSignUp(!signUp)} className="cursor-pointer">SignUp</button>
{signUp && (
   <div  className=" absolute top-20 w-100">
   <SignUp/>
</div>
)}
</div>
<div className="">
<button onClick={()=>setSignIn(!signIn)} className="cursor-pointer">SignIn</button>

{signIn && (
<div className=" absolute top-20 right-10 w-100">
    <SignIn/>  
</div>

)}

</div>






<User/>
</div>

</div>

{/* Mobile Responsive */}

<div className="block md:hidden ">
<div className="flex items-center justify-between">

<div className="">
   <div className="flex gap-x-2 ">
<Receipt className='text-orange-400'/>
<h4 className='text-black '> <span className='font-bold'>Todo</span>List</h4>
</div>
</div>

<div  className=" flex justify-between items-center gap-x-6 ">
<div className="">
<button  onClick={()=>setSignUp(!signUp)}>SignUp</button>
{signUp && (
   <div key={containerRef} className=" absolute top-20 w-100">
   <SignUp/>
</div>
)}
</div>
<div className="">

<SignIn/>  
</div>







</div>




<div className="">
<button onClick={()=>setMobileMenu(!mobileMenu) } >
   
{mobileMenu ? <X/>:<Menu/>}


</button>

{
  mobileMenu && (
<div className="">
   <div className=" ">
<ul className=' items-center justify-between gap-x-6'>
 <li>Home </li>
 <li>About Us </li>
 
</ul>
<User/>
</div>


</div>


  ) 
}

</div>

</div>


</div>


</div>


   </section>
  )
}

export default Navbar