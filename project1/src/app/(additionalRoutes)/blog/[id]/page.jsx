"use client"

import { useParams } from 'next/navigation';
import React from 'react'

const page = () => {
  const { id } = useParams();
  return (
    <div>Blog post page of {id.replace("%20", " ")}</div>
  )
}

export default page