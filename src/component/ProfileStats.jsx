import React from 'react'

function ProfileStats({Name,followers,posts,likes}) {
  return (
    <div className='profile-Stats'>
    <h1>{Name}</h1>
    
      <h2 className='stat'>{followers} <span>1530</span></h2>
      
      <h2 className='stat'>{posts} <span>500</span></h2>
      <h2 className='stat'>{likes} <span>867</span></h2>
    </div>
  )
}

export default ProfileStats
