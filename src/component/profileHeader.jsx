import React from 'react'

function profileHeader({image,Name}) {
  return (

    <div className='profile-header'>
        <img src={image} alt="User" />
        <h1>{Name}</h1>
      
    </div>
  )
}

export default profileHeader
