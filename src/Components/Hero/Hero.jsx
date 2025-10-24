import './Hero.css'
import Leftside from './Leftside/Leftside';
import Rightside from './Rightside/Rightside';


function Hero(){
    return(
        <div className="Hero">
            
            <Leftside/>
            <Rightside/>
        </div>
    )
}
export default Hero;