import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AboutUs from "./components/AboutUs"
import Blogs from "./components/Blogs"
import Careers from "./components/Careers"
import Home from "./components/Home"
import OurWorks from "./components/OurWorks"
import PageNotFound from './components/PageNotFound';
import PrivacyNotice from './components/PrivacyNotice';
import TermAndCond from './components/termsAndCond';
import WebDev from './components/WebDev';
import SkillDev from './components/SkillDev';
import UIUX from './components/UIUX';
import DigitalCard from './components/DigitalCard';

function App() {
  return (
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path='/career' element={<Careers/>} />
        <Route path='/ourworks' element={<OurWorks/>} />
        <Route path='/blogs' element={<Blogs/>} />
        <Route path='/web-development' element={<WebDev/>} />
        <Route path='/skill-devlopment' element={<SkillDev/>} />
        <Route path='/uiux-design' element={<UIUX/>} />
        <Route path='/digital-card' element={<DigitalCard/>} />
        <Route path='/notfound' element={<PageNotFound/>} />
        <Route path='/aboutUs' element={<AboutUs/>} />
        <Route path='/privacynotice' element={<PrivacyNotice/>} />
        <Route path='/termandcondition' element={<TermAndCond/>} />
        <Route path='/pagenotfound' element={<PageNotFound/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
