import React from 'react'
import "./container.css"
import { MdAutorenew } from "react-icons/md";
 import { MdOutlineShoppingBasket } from "react-icons/md";
 import { MdStoreMallDirectory } from "react-icons/md";
 import { MdSettingsBackupRestore } from "react-icons/md";
 import { MdOutlineSentimentSatisfiedAlt } from "react-icons/md";
 import { MdOutlinePower } from "react-icons/md";
function container() {
  return (
    <div>
       <section class="features-section">
    <div class="container">
      <div class="feature-box">
        <div class="icon"><MdAutorenew />
</div>
        <h3>Marketing Consulting</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipiscing elit. Perferendis quis molestiae vitae eligendi at.</p>
        <a href="#">Learn More</a>
      </div>

      <div class="feature-box">
        <div class="icon"><MdStoreMallDirectory /></div>
        <h3>Market Analysis</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipiscing elit. Perferendis quis molestiae vitae eligendi at.</p>
        <a href="#">Learn More</a>
      </div>

      <div class="feature-box">
        <div class="icon"><MdOutlineShoppingBasket /></div>
        <h3>Easy Purchase</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipiscing elit. Perferendis quis molestiae vitae eligendi at.</p>
        <a href="#">Learn More</a>
      </div>

      <div class="feature-box">
        <div class="icon"><MdSettingsBackupRestore /></div>
        <h3>Free Updates</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipiscing elit. Perferendis quis molestiae vitae eligendi at.</p>
        <a href="#">Learn More</a>
      </div>

      <div class="feature-box">
        <div class="icon"><MdOutlineSentimentSatisfiedAlt /></div>
        <h3>100% Satisfied</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipiscing elit. Perferendis quis molestiae vitae eligendi at.</p>
        <a href="#">Learn More</a>
      </div>

      <div class="feature-box">
        <div class="icon"><MdOutlinePower /></div>
        <h3>Easy Plugin</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipiscing elit. Perferendis quis molestiae vitae eligendi at.</p>
        <a href="#">Learn More</a>
      </div>
    </div>
  </section>
    </div>
  )
}

export default container
