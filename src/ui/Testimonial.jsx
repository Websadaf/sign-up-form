import React from 'react'

function Testimonial() {
  return (
    <>
    
  <section class="feedback-section">
    <div class="illustration">
      <img src="./images/jpg.svg" alt="" />
    </div>

    <div class="content">
      <h1>Communicate and  gather feedback</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
        Voluptatem neque nisi architecto autem molestias corrupti officia veniam.</p>

      <div class="testimonial">
       
        <div id="testimonial-content">
          <div class="testimonial-profile">
            <img src="person_4.jpg.webp" alt="" />
            <div className='line'>
              <h4>Grey Simpson</h4>
              <p>Co-Founder, XYZ Inc.</p>
            </div>
          </div>
          <p class="testimonial-text">
            “Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus vitae ipsa asperiores
            inventore aperiam iure?”
          </p>
        </div>
      </div>
    </div>
  </section>
 
    </>
  )
}

export default Testimonial
import './testimonial.css'
