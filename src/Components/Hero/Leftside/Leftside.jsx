import { useState } from 'react';
import './Leftside.css'




function Leftside({addNote}){
     const [title,setTitle]=useState("")
    const [description,setDescription]=useState("")

    const submitHandler=(e)=>{
        e.preventDefault();
        const newNote={
            title,
            description,
            id:new Date().toISOString(),
            isFinished:false,
        };
        addNote((prevNotes)=>[...prevNotes ,newNote])
        setTitle("");
        setDescription("");
    }
    return(
       <form onSubmit={submitHandler} className='form'>
        <h2> Add Your Note</h2>

        <div className="content">
            <label htmlFor="">Title</label>
            <input 
            type="text"
            id='title'
            name='title'
            value={title}
            placeholder='Say about this note title'
            onChange={(e)=>setTitle(()=> e.target.value)}
             />
        </div>
        <div className="content">
            <label htmlFor="">Description</label>
            <textarea name="description" 
            id="description"
            placeholder='describe about this Title'
            onChange={(e)=>setDescription(()=>e.target.value)}
            value={description}></textarea>
        </div>
        <button type='submit' className='add'>
            Add Note
        </button>
       </form>
    )
}
export default Leftside;