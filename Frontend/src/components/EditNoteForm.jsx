import React, { useState } from 'react'
import axios from "axios"

const EditNoteForm = (props) => {
    const [title, setTitle] = useState(props.selectedNotetoedit.title)
    const [description, setDescription] = useState(props.selectedNotetoedit.description)

    const fetchNotes = () => { props.fetchNotes() }

    const submitEditNote = (e) => {
        e.preventDefault()
        axios.put(`https://my-notes-app-fjs0.onrender.com/api/notes/${props.selectedNotetoedit._id}`, {
            title: title,
            description: description
        })
            .then(res => {
                console.log(res.data)
                fetchNotes()
                props.closeEditform()
            })

    }

    return (
        <form className='edit-note-form' onSubmit={submitEditNote}  >
            <h1>Edit Note</h1>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
            <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} />
            <button>Done</button>
        </form>
    )
}

export default EditNoteForm