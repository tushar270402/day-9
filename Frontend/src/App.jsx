import React, { useEffect, useState } from 'react'
import axios from "axios"
import EditNoteForm from './components/EditNoteForm'
import editNoteHandler from "./components/EditNoteForm"

const App = () => {

  const [notes, setNotes] = useState([])
  const [selectedNotetoedit, setselectedNotetoedit] = useState(null)

  function fetchNotes() {
    axios.get("https://my-notes-app-fjs0.onrender.com/api/notes")
      .then((res) => {
        setNotes(res.data.notes)
      })
  }

  useEffect(() => {
    fetchNotes()
  }, [])



  const submitHandler = (e) => {
    e.preventDefault();
    const { title, description } = e.target.elements;
    console.log(title.value, description.value)
    axios.post("https://my-notes-app-fjs0.onrender.com/api/notes", {
      title: title.value,
      description: description.value
    })
      .then(res => {
        console.log(res.data);
        fetchNotes()
      });
  }

  const deleteHandler = (noteId) => {
    axios.delete(`https://my-notes-app-fjs0.onrender.com/api/notes/${noteId}`)
      .then(res => {
        console.log(res.data);
        fetchNotes()
      })
  }

  const editNoteHandler = (noteId) => {
      const selectedNote = notes.find(note => noteId === note._id)
      setselectedNotetoedit(selectedNote)    
    }

    const closeEditform = ()=>{
      setselectedNotetoedit(null)
    }

  return (
    <>
      <form className='create-note-form' onSubmit={submitHandler}>
        <h1>Create a Note</h1>
        <input type="text" name='title' placeholder='Enter title' />
        <input type="text" name='description' placeholder='Enter description' />
        <button className='create-note-btn'>Create</button>
      </form>
      
      <div className="notes">
        {notes.map((note,id) => <div key={id} className="note">
          <div className="note-info">
            <h1>{note.title}</h1>
            <p>{note.description}</p>
          </div>
          <div className="note-btns">
            <button className='edit-note-btn' onClick={()=>{editNoteHandler(note._id)}}>Edit</button>
            <button className='delete-note' onClick={() => { deleteHandler(note._id) }}>Delete</button>
          </div>
        </div>)}
      </div>
      {selectedNotetoedit ? <EditNoteForm selectedNotetoedit={selectedNotetoedit} fetchNotes={fetchNotes} closeEditform={closeEditform}/> : null}
    </>

  )
}

export default App