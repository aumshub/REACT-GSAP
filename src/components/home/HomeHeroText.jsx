import React from 'react'
import Video from './Video'

const HomeHeroText = () => {
  return (
    <div className='font-[font1] pt-5 text-center'>
      <div className='flex justify-center items-center  text-[9.5vw] uppercase leading-[8vw]'>
        L'étincelle
      </div>
      <div className='text-[9.5vw] uppercase leading-[8vw] flex justify-center items-center'>
        qui
        <div className='h-[7vw] -mt-3 overflow-hidden rounded-full'>
          <Video  />
        </div>
        génère
      </div>
      <div className='flex justify-center items-center text-[9.5vw] uppercase leading-[8vw]'>
        la créativité
      </div>
    </div>
  )
}

export default HomeHeroText