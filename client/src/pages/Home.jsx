import React from 'react'
import Heasder from '../components/Heasder'
import Steps from '../components/Steps'
import Description from '../components/Description'
import Testimonial from '../components/Testimonial'
import GenerateButton from '../components/GenerateButton'

const Home = () => {
  return (
    <div>
        <Heasder />
        <Steps />
        <Description />
        <Testimonial />
        <GenerateButton />
    </div>
  )
}

export default Home
