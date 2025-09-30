import React from 'react'

const Button = ({name}) => {
  return (
    <div>
      <button className='px-2 py-2  rounded-lg m-4 bg-gray-300'>{name}</button>
    </div>
  )
}

export default Button
