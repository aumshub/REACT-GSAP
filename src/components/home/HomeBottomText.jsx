import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='font-[font1] font-black flex justify-center items-center gap-5'>
      <div className='hover:border-[#D3FD50] hover:text-[#D3FD50] text-[6.5vw] border-5 border-white uppercase rounded-full px-8 py-0.5 leading-25 mb-3 '> <Link to='/projects'>Projects</Link></div>
      <div className='hover:border-[#D3FD50] hover:text-[#D3FD50] text-[6.5vw] border-5 border-white uppercase rounded-full px-8 py-0.5 leading-25 mb-3 '><Link to='/agence'>Agence</Link></div>
    </div>
  )
}

export default HomeBottomText