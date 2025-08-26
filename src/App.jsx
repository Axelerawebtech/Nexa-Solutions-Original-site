import { Routes, Route } from 'react-router-dom'
import './App.css'

/* Components import */
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import BackToTopButton from './components/BackToTopButton/BackToTopButton'

/* Pages import */
import Home from './pages/Home/Home'
import AboutUs from './pages/AboutUs/AboutUs'
import ContactForm from './pages/ContactUs/ContactUs'
import ServicesPage from './pages/ServicesPage/ServicesPage'
import Blogs from './pages/Blogs/Blogs'

/* Footer link pages */
import TermsAndConditions from './pages/TermsAndConditions/TermsAndConditions'
import CookiePolicy from './pages/CookiePolicy/CookiePolicy'
import PrivacyPolicy from './pages/PrivacyPolicy/PrivacyPolicy'
import BlogOne from './pages/BlogOne/BlogOne'
import BlogTwo from './pages/BlogTwo/BlogTwo'
import BlogThree from './pages/BlogThree/BlogThree'

function App() {
  return (
    <>
      <div >
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about-us' element={<AboutUs />} />
          <Route path='/contact-us' element={<ContactForm />} />
          <Route path='/terms-and-conditions' element={<TermsAndConditions />} />
          <Route path='/cookie-policy' element={<CookiePolicy />} />
          <Route path='/privacy-policy' element={<PrivacyPolicy />} />
          <Route path='/services' element={<ServicesPage />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path='/why-social-media-marketing-is-the-backbone-of-modern-branding?' element={<BlogOne />} />
          <Route path='/beginners-guide-to-graphic-design-in-2025-learn-the-basics-easily' element={<BlogTwo />} />
          <Route path='/why-web-development-is-important-in-2025' element={<BlogThree />}/>
        </Routes>
      </div>
      <Footer />
      <BackToTopButton /> 
    </>
  )
}

export default App
