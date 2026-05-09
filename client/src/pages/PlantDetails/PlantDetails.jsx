import Container from '../../components/Shared/Container'
import { Helmet } from 'react-helmet-async'
import Heading from '../../components/Shared/Heading'
import Button from '../../components/Shared/Button/Button'
import PurchaseModal from '../../components/Modal/PurchaseModal'
import { useState } from 'react'
import { FaWhatsapp } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";

const PlantDetails = () => {
  let [isOpen, setIsOpen] = useState(false)

  const closeModal = () => {
    setIsOpen(false)
  }

  return (
    <Container>
      <Helmet>
        <title>Money Plant</title>
      </Helmet>
      <div className='mx-auto flex flex-col lg:flex-row justify-between w-full gap-12'>
        {/* Header */}
        <div className='flex flex-col gap-6 flex-1'>
          <div>
            <div className='w-full overflow-hidden rounded-xl'>
              <img
                className='object-cover w-full'
                src='https://i.ibb.co.com/wNBBXKRn/20260113090815.png'
                alt='header image'
              />
            </div>
          </div>
        </div>
        <div className='md:gap-10 flex-1'>
          {/* Plant Info */}
          <Heading
            title={'Mst Anika Amzad'}
            subtitle={`Category: ${'Lecturer'}`}
          />
          <hr className='my-6' />
          <div
            className='
          text-lg font-light text-neutral-500'
          >
            Professionally deliver sticky testing procedures for next-generation
            portals. Objectively communicate just in time infrastructures
            before.
          </div>
          <hr className='my-6' />

          <div
            className='
                text-xl 
                font-semibold 
                flex 
                flex-row 
                items-center
                gap-2
              '
          >
            <div>hellow</div>

            <img
              className='rounded-full'
              height='30'
              width='30'
              alt='Avatar'
              referrerPolicy='no-referrer'
              src='https://i.ibb.co.com/wNBBXKRn/20260113090815.png'
            />
          </div>
          <hr className='my-6' />
          
          
          <div className='flex justify-between'>
            <p className='font-bold text-3xl text-gray-500'>Time</p>
            <div>
              
              <Button label=' Call Naw' />
              
            </div>
          </div>
          <hr className='my-6' />
          <div >
           <p className='flex items-center'><FaWhatsapp />:+01xxxxxxxxx</p>
           <p className='flex items-center'><FaFacebook/>:https://www.facebook.com/share/14awUdSr7kn/</p>
           <p className='flex items-center'><FaGithub />:github</p>
           <p className='flex items-center'><BiLogoGmail />:anika.cse@kyau.edu.bd</p>
           
          </div>

          <PurchaseModal closeModal={closeModal} isOpen={isOpen} />
        </div>
      </div>
    </Container>
  )
}

export default PlantDetails
