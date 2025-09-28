import React from 'react'

const Agence = () => {
  return (
    <div>
      <div  className='h-[20vw] overflow-hidden w-[15vw] absolute top-80 bg-red-400  left-90 rounded-4xl'>
        <img className='h-full w-full object-cover' src="https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7" alt="image" />
      </div>
      <div className='relative font-[font2]'>
        <div className='mt-[60vh]'>
          <h1 className='text-[18vw] uppercase text-center leading-[14vw]'>Soixan7e <br />Douze</h1>
        </div>
        <div className='pl-[40%] mt-20'>
          <p className='text-5xl'>&nbsp;&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;  Notre curiosité nourrit notre  créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.</p>
        </div>
      </div>
    </div>
  )
}

export default Agence
