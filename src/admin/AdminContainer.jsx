import React, { useContext } from 'react'
import AdminSidebar from './AdminSidebar'
import AdminContent from './AdminContent'
import { GlobalAudioPlayer } from '../context/AudioPlayerContext'

const AdminContainer = () => {
  
  return (
    <section className='w-[100vw] flex'>
        <AdminSidebar/>
        <AdminContent/>
    </section>
  )
}

export default AdminContainer