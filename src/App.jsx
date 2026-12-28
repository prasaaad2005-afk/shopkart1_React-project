
import{Route,Routes} from 'react-router-dom'
import Home from './pages/Home.jsx'
import './App.css'
import Product from './pages/Product.jsx'
import Cart from './pages/Cart.jsx'
import ProductDetails from './pages/ProductDetails.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
 
export default function App() {

  return (
    <>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Product" element={<Product />} /> 
      <Route path="/Cart" element={<Cart />} />
      <Route path="/ProductDetails/:id" element={<ProductDetails />} />
      <Route path="/ProductDetails" element={<ProductDetails />} />
      <Route path="/Login" element={<Login />} />
      <Route path="/Register" element={<Register />} />
    </Routes>
    </>
  );
}
