import React from 'react'
import { Link } from 'react-router'

const SignIn = () => {
  return (
    <div className='w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-lg/30 p-2 sm:p-8'>
      <h4>Welcome Back </h4>

      <p>আপনার অ্যাকাউন্টে প্রবেশ করতে ইমেইল ও পাসওয়ার্ড দিন।</p>
 <form action="">
<div >
  <label className="block text-sm font-medium text-slate-700 mb-1.5">
Email Address

</label>
<input type="text"placeholder='you@example.com'
className="w-full px-3.5 py-2.5 text-sm text-slate-800 bg-slate-50 border border-slate-300 rounded-xl placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition" />
</div>

<div>
<div className="flex  items-center justify-between">
  <label>

  Password
</label>
<a
                href="#forgot-password"
                className="text-xs text-blue-600 font-medium hover:underline"
              >
                Forgot password?
              </a>
</div>

<input type="text"placeholder='Enter your password'
className="w-full px-3.5 py-2.5 text-sm text-slate-800 bg-slate-50 border border-slate-300 rounded-xl placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition" />

</div>

<button
className='w-full py-2.5 px-4 mt-2 bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white text-sm font-medium rounded-xl shadow-sm transition cursor-pointer'
>Sign In</button>



 </form>

<p>
  Don't have an account?
  <Link to="signUp" className='cursor-pointer text-blue-600 font-bold hover:text-blue-600 hover:underline'>Sign Up</Link>
</p>

    </div>
  )
}

export default SignIn