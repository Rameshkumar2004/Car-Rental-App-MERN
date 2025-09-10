import React from 'react'
import NavebarOwner from '../../Components/Owner/NavebarOwner'
import Sidebar from '../../Components/Owner/Sidebar'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div className='flex flex-col'>
        <NavebarOwner/>
        <div className='flex'>
            <Sidebar/>
            <Outlet/>
        </div>
      
    </div>
  )
}

export default Layout
