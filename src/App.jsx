import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Home from './components/Pages/Home'
import About from './components/Pages/About'
import Contact from './components/Pages/Contact'
import Footer from './components/Footer/Footer'
import Articles from './components/Pages/Articles'
import ArticleDetails from './components/Pages/ArticlesDetails'
import GardeningEssentials from './components/Pages/GardeningEssentials'
// import Hero from './components/Pages/Hero'


const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={<Home/>}
          />
        <Route
          path="/about"
          element={<About/>}
          />
        <Route
          path="/contact"
          element={<Contact/>}
          
          />
          <Route path="/articles"
           element={<Articles />}
            />
            <Route path="/articles/:id" 
            element={<ArticleDetails />} 
            />

               <Route path="/gardeningEssentials"
           element={<GardeningEssentials/>}
            />
          
      </Routes>
        <Footer/>
    </>
  )
}

export default App
