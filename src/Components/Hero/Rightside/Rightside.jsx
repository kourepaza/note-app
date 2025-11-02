import './Rightside.css'

function Rightside({ noteList, setNotes }) {
    const handleDelete = (id) => {
        const newNotes = noteList.filter((note) => note.id !== id);
        setNotes(newNotes);
    };

    return (
        <div className="history">
            {noteList.map((note) => (
                <div key={note.id} className="yournote">
                    <span className="title">{note.title}</span>
                    <span className="date">{new Date().toLocaleDateString()}</span>
                    <button className="delete" onClick={() => handleDelete(note.id)}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}

export default Rightside;