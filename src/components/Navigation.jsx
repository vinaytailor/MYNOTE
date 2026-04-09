import React from 'react'
import { Link } from 'react-router-dom'
import Styles from './Navigation.module.css'
import HouseIcon from '@mui/icons-material/House';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

export default function Navigation({id="", title="", login="", username=""}) {
  return (
    <nav className={Styles.nav}>
        <div className={Styles.logo}>
            <p className={Styles.title}>{title||"Company Name"}</p>
        </div>
        <ul className={Styles.navList}>
            <li><Link to='/' className={Styles.listItem}><HouseIcon/>Home</Link></li>
            <li><Link to={login?`/profile/${id}`:"/login"} className={Styles.listItem}>{login?`${username}`:"Login"}<AccountCircleIcon/></Link></li>
        </ul>
    </nav>
  )
}
