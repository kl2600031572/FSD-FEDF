import Home from './components/Home'
import Contact from './components/Contact'
import About from './components/About'
import { Link, Route, Routes } from "react-router-dom";
import './App.css'

function App() {

   return(
       <>
           <nav className='nav'>
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
           </nav>
           <Routes>
             <Route path="/"element={<Home/>} />
             <Route path="/about" element={<About/>} />
             <Route path="/contact" element={<Contact/>} />
           </Routes>
       </>
   )

}
export default App
