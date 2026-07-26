import { Toaster } from "react-hot-toast"
import { Route, Routes } from "react-router-dom"
import Login from "./pages/Login"
import AppLayout from "./pages/AppLayout"
import { Home } from "lucide-react"
import ProductPage from "./pages/ProductPage"
import FlashDeals from "./pages/FlashDeals"
import SearchResult from "./pages/SearchResult"
import CheckOut from "./pages/CheckOut"
import MyOrders from "./pages/MyOrders"
import OrderTracking from "./pages/OrderTracking"
import Address from "./pages/Address"
import ProtectedRoutes from "./components/ProtectedRoutes"

const App = () => {
  return (
    <>
      <Toaster position="top-right" toastOptions={{duration: 3000 , style : { background : '#1B3022' , color : "#fff" , borderRadius : "12px" , fontSize: "14px"} 
      }}/>

      <Routes>
        <Route path="/login" element = {<Login/>}/>

        <Route path="/" element = {<AppLayout/>}>
          <Route index element={<Home/>}/>
          <Route path="products" element={<ProductPage/>}/>
          <Route path="search" element={<SearchResult/>}/>
          <Route path="deals" element={<FlashDeals/>}/>

          <Route element={<ProtectedRoutes />}>
            <Route path="checkout" element={<CheckOut/>}/>
            <Route path="orders" element={<MyOrders/>}/>
            <Route path="orders/:id" element={<OrderTracking/>}/>
            <Route path="address" element={<Address/>}/>
          </Route>
        </Route>
      </Routes>
    </>
  )
}

export default App
