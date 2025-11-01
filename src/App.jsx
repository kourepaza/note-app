import { useState } from 'react'
import './App.css'
import Hero from './Components/Hero/Hero.jsx'
import Leftside from './Components/Hero/Leftside/Leftside.jsx'
import Nav from './Components/Nav/Nav.jsx'

function App() {
  
  const[notes,setNotes]=useState([]);

  return (
    <>
      <Nav/>
      <Hero noteList={notes} addNote={setNotes}/>
      
    </>
  )
}

export default App
