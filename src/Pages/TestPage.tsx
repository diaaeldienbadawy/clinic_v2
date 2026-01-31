import React, { FC,ReactNode, useState } from 'react'
import { Container } from 'react-bootstrap'
import { ActionFunction } from 'react-router-dom'
import { JsxElement } from 'typescript'

const TestPage:FC<{title?:string ,content:(close:()=>void)=>ReactNode}> = ({title,content}) => {

  const [popupOpen, setPopupOpen] = useState(true)
  const [popupShowing, setPopupShowing] = useState(true)

  const handlePopup = ()=>{
    if(popupShowing){
      setPopupOpen(false)
      setTimeout(()=>setPopupShowing(false) , 300)
    }else {
      setPopupShowing(true)
      setTimeout(()=>setPopupOpen(true ) , 10)
    }
  }


  return (<>
    <div className='d-flex flex-column justify-content-center h-100'>
        <div className='d-flex justify-content-center' onClick={handlePopup}>
            click here
        </div>
      </div>
      {
      popupShowing?(      
      <div className='popup'>
        <div className={`popup-background ${popupOpen?'':'hide'}`}>
          <div className='popup-elements h-100 w-100 d-flex'>
            <div className={`popup-window m-auto ${popupOpen?'':'hide'}`}>
              <div className='popup-header p-3 d-flex justify-content-center border-bottom'>
                <div className='w-100 text-center fw-bold'>{title}</div>
                <div className='material-symbols-outlined c-pointer btn-delete' onClick={handlePopup}>close</div>
              </div>
              <div className='popup-content p-3'>
                {content(handlePopup)}
              </div>
            </div>
          </div>
        </div>
      </div>):null
      }
  </>)
}

export default TestPage
