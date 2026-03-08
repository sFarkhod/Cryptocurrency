import React from 'react'
import { ConnectionIndicator } from './ConnectionIndicator'

type Props = {}

export default function Navbar({}: Props) {
  return (
    <header className='sticky top-0 z-50 flex justify-between border-b border-zinc-600 items-center p-6 bg-zinc-900/30 backdrop-blur-xl text-white'>
      <h1 className='text-xl font-bold'>Crypto Tracker</h1>
      <ConnectionIndicator />
    </header>
  )
}