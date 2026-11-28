import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Hero from './components/sections/Hero'
import ShowcaseSection from './components/sections/ShowcaseSection'
import Navbar from './components/Navbar'
import LogoSection from './components/sections/LogoSection'
import FeatureCards from './components/sections/FeatureCards'
import ExperienceSection from './components/sections/ExperienceSection'
import TechStack from './components/sections/TechStack'
import Contact from './components/sections/Contact'
// import AskAboutMe from './components/sections/Askaboutme'
import Footer from './components/sections/Footer'
import SectionFrame from './components/SectionFrame'
import WorkPage from './components/pages/WorkPage'


const HomePage = () => {
  return (
    <>
    <SectionFrame>
      <Hero />
    </SectionFrame>
    {/* <FeatureCards/> */}
    <SectionFrame>
      <TechStack/>
    </SectionFrame>
    <SectionFrame>
      <ShowcaseSection/>
    </SectionFrame>
    {/* <LogoSection/> */}
    {/* <ExperienceSection/> */}
    {/* <AskAboutMe/> */}
    <SectionFrame>
      <Contact/>
    </SectionFrame>
    <Footer/>
    </>
  )
}

const App = () => {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/work" element={<WorkPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App