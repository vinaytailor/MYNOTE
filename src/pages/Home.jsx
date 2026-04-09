import React,{useEffect, useState} from 'react'
import Navigation from '../components/Navigation'
import {useNavigate} from 'react-router-dom'
import Styles from './Home.module.css'
import LeftNav from '../components/LeftNav'

export default function Home() {
    let navigate = useNavigate();
    let [username, setUsername] = useState("");
    let [id, setId] = useState("");
    // eslint-disable-next-line no-unused-vars
    let [notes, setNotes] = useState([]);
    let [selectedNote, setSelectedNote] = useState(null);

    useEffect(()=>{
        let userData = JSON.parse(localStorage.getItem('userData'));
        let token = localStorage.getItem('token');
        if(!token){
            navigate('/login');
        }
        else{
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setUsername(userData.name);
          setId(userData?.id);
        }
    }, [navigate])

    const handleNoteSelect = (note) => {
        setSelectedNote(note);
    }

    return(
    <div>
        <Navigation login='true' title='MyNotes for Revisions' username={username} id={id} />
        <div className={Styles.container}>
          <div className={Styles.left}>
            <LeftNav onSelectNote={handleNoteSelect} />
          </div>
          <div className={Styles.right}>
            <div className={Styles.right_top}>
              <h1>{selectedNote?.title || 'My Notes'}</h1>
            </div>
            {selectedNote && (
              <div className={Styles.note_content}>
                <p>{selectedNote.description}</p>
              </div>
            )}
          </div>
        </div>
    </div>
  )
}
