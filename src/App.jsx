import {Routes,Route} from 'react-router-dom'
import Home from './pages/home'
import About from './pages/About'
import Contact from './pages/contact'
import Navbar from './components/Navbar'
import Map from './pages/map'
const App=()=>{
  return(<div>

           <Navbar/>
           <Routes>

            <Route path='/' element={<Home/>}/>
            <Route path='/About' element={<About/>}/>
            <Route path='/contact' element={<Contact/>}/>
            <Route path='/map' element={<Map/>}/>
           </Routes>
           </div>
  )
}
export default App