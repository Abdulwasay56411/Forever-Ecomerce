import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16 items-center'>
        <img className='w-full md:max-w-112.5' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:h-2/4 text-gray-600'>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptate qui doloribus magnam laboriosam reprehenderit eum officia earum, itaque blanditiis quaerat sequi consequuntur error fugiat expedita dicta eos ipsam sunt, cupiditate inventore corrupti incidunt porro aliquid?</p>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eveniet voluptas ducimus reprehenderit, quas aut nemo praesentium id repellat repellendus, consectetur accusantium tempore quam cumque, minus culpa iste voluptatibus dolorem autem.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Doloribus rerum, excepturi iusto eius recusandae et dicta natus non nam cupiditate.</p>
        </div>
      </div>
      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border border-gray-400 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia ut sint quasi perferendis animi maiores?</p>
        </div>
        <div className='border border-gray-400 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia ut sint quasi perferendis animi maiores?</p>
        </div>
        <div className='border border-gray-400 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia ut sint quasi perferendis animi maiores?</p>
        </div>
      </div>
      <NewsletterBox/>
    </div>
  )
}

export default About