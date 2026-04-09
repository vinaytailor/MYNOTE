/* eslint-disable no-unused-vars */
import React, { use } from 'react'
import Styles from './LeftNav.module.css'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'       
import axios from 'axios'
import CustomButton from './CustomButton'
export default function LeftNav() {
    const navigate = useNavigate();
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filter, setFilter] = useState("");
    
    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('userData'))?.token;
        if (!token) {
            navigate('/login');
        }
    }, [navigate]);


    const fetchNotes = async () => {
        setLoading(true);
        try {
            const response = await axios.get('http://localhost:8080/api/notes',
                {
                    Headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    }
                }
            )
            setNotes(response.data);
            setLoading(false);
        } catch (Error) {
            setError(Error);
        } finally {
            setLoading(false);
        }
    }
    
    useEffect(() => {
        fetchNotes();
    }, [])
    
    const filteredNotes = notes.filter(note => 
        note.title?.toLowerCase().includes(filter.toLowerCase())
    );
    
  return (
    <div className={Styles.container}>
        {error&& <p>{error}</p>}
        {loading && <p>Loading.....</p>}
        <h1>My Notes</h1>
       {notes.map(note => (
        <div key={note.id} className={Styles.note}>
            <Link to={`/notes/${note.id}`} className={Styles.link}>
                {note.title}
            </Link>
        </div>
      ))}
    <CustomButton btnText='Create Note' handler={() => navigate('/createNote')}  />
    </div>
  )
}
