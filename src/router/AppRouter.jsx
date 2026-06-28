import NavbarContainer from "../components/NavbarContainer"
import ItemListContainer from "../components/ItemListContainer"
import { BrowserRouter, Routes, Route } from "react-router"
import ItemDetailContainer from "../components/ItemDetailContainer"
import CartContainer from "../components/CartContainer"
import Checkout from "../components/Checkout"
import { Toaster } from "react-hot-toast"
import QuienesSomos from "../components/Quienessomos"
import Blog from "../components/Blog"
import Contactanos from "../components/Contactanos"


function AppRouter() {
  return (
        <BrowserRouter>
          <NavbarContainer />
    <Routes>
      <Route path="/quienes-somos" element={<QuienesSomos />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/contactanos" element={<Contactanos />} />
      <Route path="/" element={<ItemListContainer/>} />
      <Route path="/category/:categoryName" element={ <ItemListContainer/> } />
      <Route path="/item/:id" element={<ItemDetailContainer/>} />
      <Route path="/cart" element={<CartContainer/>} />
      <Route path="/checkout" element={<Checkout/>} />
    </Routes>
    <Toaster position="bottom-right" />
      </BrowserRouter>
  )
}

export default AppRouter