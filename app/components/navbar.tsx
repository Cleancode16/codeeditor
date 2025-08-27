import React from 'react'
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from '@clerk/nextjs'
function Navbar() {
  return (
    <div className='flex justify-between items-center'>
      <ul className='flex w-full gap-4 ml-108'>
        <li>Home</li>
        <li>About</li>
        <li>Contact us</li>
      </ul>
      <div className='flex ml-2'>
        
         <SignedOut>
              <SignInButton />
              <SignUpButton>
                <button className="bg-red-400 rounded-md p-1 w-24 m-1">
                  Sign Up
                </button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
      </div>
          
    </div>
  )
}

export default Navbar