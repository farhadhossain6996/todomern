import React, { useState } from 'react'
import { Receipt, User, } from "lucide-react";


const Navbar = () => {
    const [signUp,setSignUp]=useState(false)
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
<div className="flex justify-between items-center gap-x-6">
<button onClick={()=> setSignUp(!signUp)} 
> SignUp </button>

{signUp && (
   <div className="absolute top-10 ">
      <h3>give ur user name </h3>
   </div>
)

}

<button>SignIn </button>
   

<User/>
</div>


</div>


   </section>
  )
}

export default Navbar