
import React from 'react'

import ProfileHeader from './profileHeader';
import ProfileStats from './ProfileStats.jsx';


function index() {
    const userData = {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFcyssMbcvEkMiCDu8zrO9VuN-Yy1aW1vycA&s",
        Name:"Sadaf Tariq",
    followers:"Followers ",
    posts:" Posts",
    likes:"Likes",
    };
  return (
<>
<div id="body">
<div className='profile-container'>
    <ProfileHeader image={userData.image} Name={userData.Name}/>
    <ProfileStats followers ={userData.followers} posts ={userData.posts } likes={userData.likes}/>

</div>
</div>

</>
  )

    
}

export default index
import './profile.css'













// import React from 'react'
// let = image[
//     {
//     <img src="https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.crazyegg.com%2Fblog%2Fhomepage-design%2F&psig=AOvVaw3Z_9FhIAyBkHAgwR5ACli_&ust=1761459625923000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCKD075HbvpADFQAAAAAdAAAAABAM" alt="" />
//     },
// ]



// export default profileHeader

