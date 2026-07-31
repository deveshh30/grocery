import { Outlet } from 'react-router-dom'
import Banner from '../components/Banner'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Features from '../components/Features'

const AppLayout = () => {
  return (
    <>
      <Banner/>
      <Navbar/>
      <Hero/>
      <Features/>
      

      <main className='min-h-screen'>
        <Outlet/>
      </main> 

      <p>footer</p> 
      <p>cartSidebar</p> 
    </>
  )
}

export default AppLayout
