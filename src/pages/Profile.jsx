// eslint-disable-next-line no-unused-vars
import React, { useEffect, useState } from 'react'
import Styels from './Profile.module.css'
import axios from 'axios'
import NavBar from '../components/Navigation'
import CustomButton from '../components/CustomButton'
import { useNavigate } from 'react-router-dom'

export default function Profile() {
  let [err, setErr] = React.useState("");
  let [data, setData] = React.useState({});
  let token = JSON.parse(localStorage.getItem('userData'))?.token;
  let Id = JSON.parse(localStorage.getItem('userData'))?.id;
  let navigate = useNavigate();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    fatchData();
  })
    async function fatchData() {
      try {
        let res = await axios.get(`http://localhost:8080/profile/${Id}`, {
          headers: {
            "Content-Type": "application/json",
            "authorization": `Bearer ${token}`
          }
        });
        if (res.status === 200) {
          // alert("Profile data fetched successfully");
          setData(res.data.data);
          // console.log( res.data.data);
        }
        else {
          alert("Failed to fetch profile data");
        }

      } catch (error) {
        setErr(error.message);
        console.error("Error fetching profile data:", error);
      }
    }
    function logoutHandler() {
      localStorage.removeItem('userData');
      navigate('/login');
    }

  return (
    <>
    <NavBar login="true" title="MyNotes For Revision" username={data.name} id={Id} />
    <div className={Styels.profileCard}>
        {err && <p className={Styels.error}>{err}</p>}
        <h1 className={Styels.title}>Profile</h1>
        <div className={Styels.profileInfo}>
          <p><span className={Styels.label}>Name:</span> {data.name}</p>
          <p><span className={Styels.label}>Email:</span> {data.email}</p>
          <p><span className={Styels.label}>Role:</span> {data.role}</p>
          <p><span className={Styels.label}>Phone:</span> {data.phone}</p>
        </div>
        <CustomButton btnText="Refresh" onClick={fatchData} customStyle={Styels.btn} />
        <CustomButton btnText="Logout" handler={logoutHandler} customStyle={Styels.btn} />
    </div>
    </>
  )
}