import React from 'react'
import { Link } from 'react-router-dom'

const HomePage = () => {
  return (
    <div className='min-h-screen flex flex-col items-center justify-center text-center
    p-6 bg-gradient-to-br from-[#2e0260] to-[#15162e]'>
        <h1 className='text-6xl font-extrabold mb-6 text-white'>AI Site Builder</h1>
        <p className='text-xl text-white max-w-xl mb-8'>Turn your ideas into beautiful sitemaps instantly using AI</p>
        <Link 
        to="/generate"
        className='px-6 py-3 bg-white/10 hover:bg-white/20 rounded-full'>
        Generate your sitemap
        </Link>
    </div>
  )
}

export default HomePage