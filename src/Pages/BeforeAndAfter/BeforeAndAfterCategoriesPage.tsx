import React, { useEffect, useState } from 'react'
import { ListVM, PaginatedListVM } from '../../MyLib/Structure/ViewModels/Abstracts/ListVM'
import { beforeAndAfterCategory } from '../../Structure/Models/beforeAndAfterCategory'
import { useVM } from '../../MyLib/Structure/Utilities/ViewModelStructure'
import { useLocation } from 'react-router-dom'
import { Container } from 'react-bootstrap'
import { BeforeAndAfterCategoryClient } from '../../Structure/Api/Clients/BeforeAndAfterCategoryClient'
import { navigator } from '../../MyLib/Components/Facilities'
import { Globals } from '../../MyLib/Structure/Globals/Global'
import { beforeAndAfter } from '../../Structure/Models/beforeAndAfter'

export const BeforeAndAfterCategoriesPage = () => {
      const control = useVM<BeforeAndAfterCategoriesPageVM>(new BeforeAndAfterCategoriesPageVM())
      const location = useLocation()
      useEffect(()=>{
        control.initiate()
      },[])
      const getRandomNumber = () => {
        const numbers = [1, 1.1, 1.2];
        return numbers[Math.floor(Math.random() * numbers.length)];
      };

  return (
    <div className='page'>
    <Container className='py-5 h-100'>
      <div className='d-flex flex-column justify-content-start h-100'>
        <h3 className='text-center'>البومات صور قبل و بعد</h3>
        <div className='py-4'>
            {
                control.Data?.map((item,index)=>
                    {
                        const Item = ()=>{
                            const [beforeAndAfter, setBeforeAndAfter] = useState<beforeAndAfter|null>(null)
                            const [collapsed, setCollapsed] = useState(true)

                            const collapse = (i:beforeAndAfter)=>{
                                if(collapsed){
                                    setBeforeAndAfter(i)
                                    setCollapsed(false)
                                }else{
                                    if(i == beforeAndAfter){
                                        setCollapsed(true)
                                        setTimeout(()=>setBeforeAndAfter(null) , 500)
                                    }else{
                                        setCollapsed(true)
                                        setTimeout(()=>{
                                            setBeforeAndAfter(i) 
                                            setCollapsed(false)
                                        }, 600)
                                    }
                                }
                            } 

                            return(
                                <div className={`gallery-I ${collapsed?'':'show'} border-bottom px-2`}>
                                <div className='py-5'>
                                    <div className='d-flex justify-content-between'>
                                        <h3>{item.title}</h3>
                                    </div>
                                    <div className=' text-color-gray' dangerouslySetInnerHTML={ { __html:item.description??'' } }></div>
                                    <div className='d-flex flex-wrap justify-content-start py-3'>
                                    {
                                        item.before_and_afters?.map((it,ind)=>(
                                            <div className='ps-md-5 py-3'  onClick={()=>collapse(it)}>
                                                <div className='position-relative d-flex ratio ratio-16x9 border-0 p-0 m-0 bg-transparent' style={{ width:'200px' }}>
                                                    <div className='position-absolute w-100 h-100 top-0 start-0 d-flex flex-column border-0 justify-content-end p-0 m-0 z-2 rounded-3 overflow-hidden'>
                                                        <div className=' glass-effect-II px-3 py-2 border-0 fw-bold '>
                                                            {it.title}
                                                        </div>
                                                    </div>
                                                    {
                                                        it.before_and_after_photos?.map((photo,photoInd)=>photoInd>3?null:(
                                                            <div className={`position-absolute w-100 h-100 top-0 start-0 rounded-3 overflow-hidden shadow p-2 `} style={{ transition:'transform 4s ease-in-out' ,zIndex:-photoInd ,transform:`translate(${-photoInd*5}px,${photoInd*5}px)` }}>
                                                                <img src={photo.before_and_after_img as string} className='w-100 h-100'/>
                                                            </div>
                                                        ))
                                                    }
                                                </div>
                                            </div>
                                        ))
                                    }
                                    </div>
                                </div>
                                <div className='gallery-content' style={{ maxHeight:collapsed?0:(200+((((beforeAndAfter?.description?.length??0)/40))*40)+(beforeAndAfter?.before_and_after_photos?.length??0)*150) }}>
                                    <h4 className=' text-center'>{beforeAndAfter?.title}</h4>
                                    <div className='text-color-gray text-center' dangerouslySetInnerHTML={{ __html:beforeAndAfter?.description??'' }}></div>
                                    <div className='d-flex flex-wrap justify-content-start p-md-5'>
                                        {
                                            beforeAndAfter?.before_and_after_photos?.map((photo,ind)=>(
                                                <div className=' px-md-3 py-3 m-auto'>
                                                    <div className='d-flex ratio ratio-16x9 rounded-2 overflow-hidden shadow' style={{ minWidth:'260px' }}>
                                                        <img className='w-100 h-100' src={photo.before_and_after_img as string} />
                                                    </div>  
                                                </div>
                                            ))
                                        }
                                    </div>
                                </div>
                            </div>
                            )
                        }
                        return(<Item></Item>)
                    }
                    
                    
                    
                    

                )
            }
        </div>
      </div>
    </Container>
    </div>

  )
}

export class BeforeAndAfterCategoriesPageVM extends ListVM<beforeAndAfterCategory>{
    constructor(){
        super( BeforeAndAfterCategoryClient , false)
    }
}


