import { Outlet } from 'react-router-dom'
import Banner from '../components/Banner'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Features from '../components/Features'
import Category from '../components/HomeCategories'
import ProductGrid from '../components/ProductGrid'
import DownloadBanner from '../components/DownloadBanner'
import Newsletter from '../components/NewsLetter'
import Footer from '../components/Footer'

const AppLayout = () => {
  return (
    <>
      <Banner/>
      <Navbar/>
      <Hero/>
      <Features/>
      <Category/>
      <ProductGrid/>
      <DownloadBanner/>
      <Newsletter/>
      <Footer/> 

      

      <main className='min-h-screen'>
        <Outlet/>
      </main> 

    </>
  )
}

export default AppLayout
