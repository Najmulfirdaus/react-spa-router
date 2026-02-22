import {Link} from 'react-router-dom'
const Navbar=()=>{
    return  <div> 
        {/* <a href="/">home</a>
        <a href="/about">About</a>
        <a href="/contact">contact</a>
        <a href="/map">map</a>
        
        */}

        <Link to='/'>home</Link>
        <Link to='/about'>About</Link>
        <Link to='/contact'>Contact</Link>
        <Link to='/map'>Map</Link>
    </div>
}
export default  Navbar