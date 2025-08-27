"use client"
import React from 'react'
import { useUser } from '@clerk/nextjs'
function About() {
 const { isSignedIn, user, isLoaded } = useUser();

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  if (!isSignedIn) {
    return <div>Sign in to view this page</div>;
  }


  return (
    <div>About
      <div>Hello {user.firstName}!</div>;
    </div>
    
  )
}

export default About