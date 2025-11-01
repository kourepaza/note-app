import './Rightside.css'

function Rightside({noteList}){
    return(
        <div className="history">
            {noteList.map((note)=>(
            <div key={note.id} className="yournote">
                <span className="title">{note.title}</span>
                <span className="date">{new Date().toLocaleDateString()}</span>
            </div>
             ))}
        </div>
    )
}
export default Rightside