import './Rightside.css'

function Rightside({ noteList, setNotes }) {
    const handleDelete = (id) => {
        const newNotes = noteList.filter((note) => note.id !== id);
        setNotes(newNotes);
    };


    const handleComplete = (id) => {
  setNotes((prev) =>
    prev.map((note) =>
      note.id === id ? { ...note, isFinished: !note.isFinished } : note
    )
  );
};

    return (
        <div className="history">
            {noteList.length === 0 ? (
    <p className="no-notes">No notes yet...</p>
) : (
    noteList.map((note) => (
        <div key={note.id} className="yournote">
            <span className="title">
                
                <p
  style={{
    color: "white",
    textDecoration: note.isFinished ? "line-through" : "none",
  }}
>
  {note.title}
</p>


               
                </span>
            <span className="date">{new Date().toLocaleDateString()}</span>
            <button className="delete" onClick={() => handleDelete(note.id)}>
                Delete
            </button>

            <button
                className="done-button"
                aria-label="complete note"
                onClick={() => handleComplete(note.id)}
                >
                <i class="fa-solid fa-check">Done</i>
            </button>
        </div>
    ))
)}
           
        </div>
    );
}

export default Rightside;