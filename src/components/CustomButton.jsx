import React from 'react'
import Styles from './CustomButton.module.css'

export default function CustomButton({btnText="", customStyle="",handler=()=>{}}) {
  return (
    <button className={`${Styles.defaultStyle} ${customStyle}`} onClick={handler}>{btnText||"Submit"}</button>
  )
}
