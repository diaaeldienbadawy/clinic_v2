import React, { ComponentType, ReactElement, useEffect, useState } from 'react'
import { Globals } from '../../MyLib/Structure/Globals/Global'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMailBulk, faPhone, faPhoneSquare } from '@fortawesome/free-solid-svg-icons'
import { faFacebook, faInstagram, faWhatsapp, faYoutube } from '@fortawesome/free-brands-svg-icons'
import { JsxElement } from 'typescript'
import { InterActive, useVM } from '../../MyLib/Structure/Utilities/ViewModelStructure'

const Contactss = () => {

  const [isHover, setIsHover] = useState(false)  
  const [loaded, setLoaded] = useState(false)
  let position = 0
  let delay = 0

  let list : ReactElement[]=[];



  useEffect(()=>{
    setLoaded(false)
    let delay = 0
    let items = Globals.customerService.data
    if(items.mobile) delay++
    if(items.whatsapp) delay++
    if(items.facebook) delay++
    if(items.instegram) delay++
    if(items.email) delay++
    if(items.youtube) delay++

    setLoaded(true)
  },[Globals.customerService.data])

  return (
    <>
      <div className='d-flex flex-column contacts-trigger  justify-content-end ' onMouseEnter={()=>setIsHover(true)} onMouseLeave={()=>setIsHover(false)}>
        <div className='glass-effect-II glass-shadow rounded-circle d-flex w-100 h-100 '>
           <div className='m-auto material-symbols-outlined fs-2'>forum</div>
        </div>
      </div>
      {
        loaded?(<>
        {
          Globals.customerService.data.mobile?(          
          <div className={`d-flex flex-column justify-content-center c-pointer glass-effect-II glass-shadow rounded-circle contact-icon ${isHover?'show':'hide'}`} style={{bottom:`${115+60*position++ }px` , transitionDelay:`${200+50*delay--}ms` }} onMouseEnter={()=>setIsHover(true)} onMouseLeave={()=>setIsHover(false)}>
            <FontAwesomeIcon className='fa-brands' onClick={()=>{
                if (Globals.customerService.data.mobile) { 
                    window.location.href = 'tel:' + Globals.customerService.data.mobile;
                  } else {
                    console.error("رقم الهاتف غير متاح");
                  }
            }} icon={faPhone} fontSize={30} style={{ color:'inherit' }} />
          </div>):(null)
        }
        {
          Globals.customerService.data.whatsapp?(   
          <div className={`d-flex flex-column justify-content-center c-pointer glass-effect-II glass-shadow rounded-circle contact-icon ${isHover?'show':'hide'}`} style={{bottom:`${115+60*position++ }px` , transitionDelay:`${200+50*delay--}ms`  }} onMouseEnter={()=>setIsHover(true)} onMouseLeave={()=>setIsHover(false)}>
            <FontAwesomeIcon  className='fa-brands' onClick={()=>window.open('https://wa.me/'+Globals.customerService.data.whatsapp?.replaceAll(' ',''))} icon={faWhatsapp} fontSize={30}  style={{ color:'inherit' }}/>
          </div>):(null)
        }
        {
          Globals.customerService.data.facebook?(   
          <div className={`d-flex flex-column justify-content-center c-pointer glass-effect-II glass-shadow rounded-circle contact-icon ${isHover?'show':'hide'}`} style={{bottom:`${115+60*position++ }px` , transitionDelay:`${200+50*delay--}ms` }} onMouseEnter={()=>setIsHover(true)} onMouseLeave={()=>setIsHover(false)}>
            <FontAwesomeIcon  className='fa-brands' onClick={()=>window.open(Globals.customerService.data.facebook)} icon={faFacebook} fontSize={30} style={{ color:'inherit' }} />
          </div>):(null)
        }
        {
          Globals.customerService.data.instegram?( 
          <div className={`d-flex flex-column justify-content-center c-pointer glass-effect-II glass-shadow rounded-circle contact-icon ${isHover?'show':'hide'}`} style={{bottom:`${115+60*position++ }px` , transitionDelay:`${200+50*delay--}ms` }} onMouseEnter={()=>setIsHover(true)} onMouseLeave={()=>setIsHover(false)}>
            <FontAwesomeIcon  className='fa-brands' onClick={()=>window.open(Globals.customerService.data.instegram)} icon={faInstagram} fontSize={30} style={{ color:'inherit' }} />
          </div>):(null)
        }
        {
          Globals.customerService.data.email?( 
          <div className={`d-flex flex-column justify-content-center c-pointer glass-effect-II glass-shadow rounded-circle contact-icon ${isHover?'show':'hide'}`} style={{bottom:`${115+60*position++ }px` , transitionDelay:`${200+50*delay--}ms` }} onMouseEnter={()=>setIsHover(true)} onMouseLeave={()=>setIsHover(false)}>
            <FontAwesomeIcon  className='fa-brands' onClick={()=>window.open(Globals.customerService.data.email)} icon={faMailBulk} fontSize={30} style={{ color:'inherit' }} />
          </div>):(null)
        }
        {
          Globals.customerService.data.youtube?( 
          <div className={`d-flex flex-column justify-content-center c-pointer glass-effect-II glass-shadow rounded-circle contact-icon ${isHover?'show':'hide'}`} style={{bottom:`${115+60*position++ }px` , transitionDelay:`${200+50*delay--}ms` }} onMouseEnter={()=>setIsHover(true)} onMouseLeave={()=>setIsHover(false)}>
            <FontAwesomeIcon  className='fa-brands' onClick={()=>window.open(Globals.customerService.data.youtube)} icon={faYoutube} fontSize={30} style={{ color:'inherit' }} />
          </div>):(null)
        }
        </>):<></>
      }
    </>
  )
}

export default Contactss
