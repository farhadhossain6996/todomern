import { Receipt, User, } from "lucide-react";
import { useState,useRef } from 'react';
import SingnUp from "../HelperSection/SignUp";
import SignUp from "../HelperSection/SignUp";
import SignIn from "../HelperSection/SignIn";



const Navbar = () => {
    const [signUp,setSignUp]=useState(false)
    const containerRef = useRef(null);
  return (
   <section >
<div className="container   flex justify-between items-center ">
   {/* logoPart */}
<div className="flex gap-x-2 ">
<Receipt className='text-orange-400'/>
<h4 className='text-black '> <span className='font-bold'>Todo</span>List</h4>
</div>
<div className=" ">
<ul className='flex items-center justify-between gap-x-6'>
 <li>Home </li>
 <li>About Us </li>
 
</ul>

</div>
<div  className=" flex justify-between items-center gap-x-6 ">
<div className="">
<button  onClick={()=>setSignUp(!signUp)}>SignUp</button>
{signUp && (
   <div key={containerRef} className=" absolute top-20">
   <SignUp/>
</div>
)}
</div>
<div className="">
<li>SignIn</li>
 <SignIn/>  
</div>






<User/>
</div>


</div>


   </section>
  )
}

export default Navbar