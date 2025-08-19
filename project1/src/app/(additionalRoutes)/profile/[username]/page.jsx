"use client"

import { useParams } from 'next/navigation';
import React from 'react'

const page = () => {
    const { username } = useParams();
  return (
    <div>Profile page of {username.replace("%20", " ")}</div>
  )
}

export default page