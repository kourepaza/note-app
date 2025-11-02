import './Hero.css'
import Leftside from './Leftside/Leftside';
import Rightside from './Rightside/Rightside';

function Hero({ noteList, addNote }) {
    return (
        <div className="Hero">
            <Leftside addNote={addNote} />
            <Rightside noteList={noteList} setNotes={addNote} />
        </div>
    );
}

export default Hero;