import React from 'react'

function Section1() {
  return (
    <div className='w-full h-screen flex items-center justify-between'>
      <div className="w-1/3 h-full flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-white mb-4">Section 1</h2>
        <p className="text-white">This is the first section of the page.</p>
      </div>
      <div className="w-1/3 h-full flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-white mb-4">Section 1-2</h2>
        <p className="text-white">This is the second section of the page.</p>
      </div>
    </div>
  )
}

export default Section1
